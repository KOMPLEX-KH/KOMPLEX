// Turns the lesson sources into the files the app loads: public/lessons/**
// Run from apps/web:  node lessons/build.mjs
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import plan from "./curriculum.mjs";
import pictures from "./pictures.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "../public/lessons");
const { icons } = createRequire(import.meta.url)("lucide-react");
const katex = createRequire(import.meta.url)("katex");
console.warn = () => {}; // KaTeX warns about every Khmer letter inside a formula; they display fine
const fail = (message) => { console.error("✗ " + message); process.exitCode = 1; };

const write = (file, data) => {
  fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
  fs.writeFileSync(path.join(out, file), data);
};

// Every formula must be readable by the page's maths renderer, every picture must exist.
const check = (node, where) => {
  if (Array.isArray(node)) return node.forEach((n) => check(n, where));
  if (!node || typeof node !== "object") return;
  if (node.type === "InlineMath" || node.type === "BlockMath") {
    try { katex.renderToString(node.props.math ?? "", { strict: "ignore" }); } catch (e) { fail(`${where}: ${e.message}`); }
  }
  if (typeof node.src === "string" && node.src.startsWith("/") && !fs.existsSync(path.join(out, "..", node.src))) fail(`${where}: missing ${node.src}`);
  if (node.type === "exercise") for (const q of node.props.questions) {
    const seen = new Set(q.options.map((o) => JSON.stringify(o)));
    if (seen.size !== q.options.length || !(q.correctAnswer >= 0 && q.correctAnswer < q.options.length)) fail(`${where}: question ${q.id}`);
    for (const o of q.options) if (typeof o === "string" && (o.startsWith("\\") || o.includes("{"))) check({ type: "InlineMath", props: { math: o } }, where);
  }
  Object.values(node).forEach((v) => check(v, where));
};

for (const [name, svg] of Object.entries(pictures)) write(`media/${name}`, svg);

const names = JSON.parse(fs.readFileSync(path.join(here, "names.json"), "utf8"));
for (const file of ["maths", "physics", "chemistry", "biology"]) {
  for (const t of (await import(`./src/${file}.mjs`)).default) {
    names[t.id] = t.name;
    write(`topics/${t.id}.json`, JSON.stringify(t.content));
  }
}

const used = new Set();
const grades = plan.map((g) => ({
  id: g.id, name: g.name, orderIndex: g.id,
  subjects: g.subjects.map((s) => ({
    id: s.id, name: s.name, icon: s.icon, orderIndex: s.id, gradeId: g.id,
    lessons: s.lessons.map(([name, icon, topics], i) => {
      if (!icons[icon]) fail(`no icon ${icon}`);
      return {
        id: i + 1, name, icon, orderIndex: i + 1, subjectId: s.id,
        topics: topics.map((id, k) => {
          if (used.has(id)) fail(`topic ${id} is listed twice`);
          used.add(id);
          const file = path.join(out, `topics/${id}.json`);
          if (!names[id] || !fs.existsSync(file)) fail(`topic ${id} has no content`);
          else check(JSON.parse(fs.readFileSync(file, "utf8")), `topic ${id}`);
          return { id, name: names[id], orderIndex: k + 1, lessonId: i + 1 };
        }),
      };
    }),
  })),
}));
// Grades 9 to 11 have no lessons of their own here yet. Their list is a copy of the backend's, and the app
// asks the backend for each topic that has no file (src/services/lessons.ts).
const others = JSON.parse(fs.readFileSync(path.join(here, "other-grades.json"), "utf8"));
for (const id of Object.keys(names)) if (!used.has(+id)) fail(`topic ${id} (${names[id]}) is not in the curriculum`);

const body = JSON.stringify([...grades, ...others]);
write("curriculum.json", body);
// The app keeps the curriculum in the browser; a new version makes it fetch again.
fs.writeFileSync(path.join(here, "../src/constants/lessons.ts"), `// Written by lessons/build.mjs\nexport const LESSONS_VERSION = "${createHash("md5").update(body).digest("hex").slice(0, 8)}";\n`);
console.log(`${used.size} topics in ${grades.flatMap((g) => g.subjects.flatMap((s) => s.lessons)).length} chapters`);
