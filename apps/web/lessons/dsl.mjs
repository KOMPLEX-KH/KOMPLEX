// Small helpers for writing a lesson as plain text instead of nested JSON.
// In text: $x$ is inline maths, $$x$$ on its own line is a centred formula,
// **x** is bold, lines starting with "- " are a list, lines like "| a | b |" are a table.
const el = (type, props, children) => ({ type, props: { ...props, children } });

const inline = (s) => {
  const out = [];
  for (const part of s.split(/(\$[^$]+\$|\*\*[^*]+\*\*)/)) {
    if (!part) continue;
    if (part[0] === "$") out.push({ type: "InlineMath", props: { math: part.slice(1, -1) } });
    else if (part.startsWith("**")) out.push(el("strong", {}, inline(part.slice(2, -2))));
    else out.push(part);
  }
  return out.length === 1 ? out[0] : out;
};

export const text = (src) => {
  const lines = src.trim().split("\n").map((l) => l.trim());
  const blocks = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l) continue;
    if (l.startsWith("$$")) blocks.push({ type: "BlockMath", props: { math: l.replace(/^\$\$|\$\$$/g, "") } });
    else if (l.startsWith("- ")) {
      const items = [];
      for (; i < lines.length && lines[i].startsWith("- "); i++) items.push(el("li", {}, inline(lines[i].slice(2))));
      i--;
      blocks.push(el("ul", { className: "list-disc pl-6 space-y-2" }, items));
    } else if (l.startsWith("|")) {
      const rows = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) rows.push(lines[i].split(/\s*(?<!\\)\|\s*/).slice(1, -1));
      i--;
      const row = (cells, tag, className) => el("tr", {}, cells.map((c) => el(tag, { className }, inline(c) || "")));
      const cell = "border border-gray-200 dark:border-zinc-700 px-3 py-2 align-top";
      blocks.push(el("div", { className: "overflow-x-auto" }, [
        el("table", { className: "w-full text-left border-collapse" }, [
          el("thead", {}, [row(rows[0], "th", `${cell} bg-indigo-50 dark:bg-indigo-900/40 font-bold`)]),
          el("tbody", {}, rows.slice(1).map((r) => row(r, "td", cell))),
        ]),
      ]));
    } else blocks.push(el("p", {}, inline(l)));
  }
  return el("div", { className: "space-y-3" }, blocks);
};

export const r = String.raw;
export const def = (title, body) => ({ type: "definition", props: { title, content: text(body) } });
export const tip = (title, body) => ({ type: "tip", props: { title, content: text(body) } });
export const warn = (body) => ({ type: "warning", props: { content: text(body) } });
export const ex = (question, steps, answer) => ({
  type: "example",
  props: { question: text(question), content: "", steps: steps.map(([title, content]) => ({ title, content: text(content) })), answer: text(answer) },
});
export const graph = (...latex) => ({
  type: "graph",
  props: { expressions: latex.map((l, i) => ({ id: String(i + 1), latex: l, color: ["#2563eb", "#dc2626", "#059669"][i % 3] })) },
});
export const picture = (src, title, explanation) => ({
  type: "imageExplanation",
  props: { src: `/lessons/media/${src}`, imageAlt: title, title, explanation: text(explanation) },
});
// The right answer is always written first; the page shuffles the options.
export const quiz = (...questions) => ({
  type: "exercise",
  props: { questions: questions.map(([question, ...options], i) => ({ id: String(i + 1), question: text(question), options, correctAnswer: 0 })) },
});
export const topic = (id, name, ...content) => ({ id, name, content });
