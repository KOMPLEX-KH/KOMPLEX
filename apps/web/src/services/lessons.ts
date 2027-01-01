import type { createFeedCurriculumsService } from "@core-services/feed/curriculums";

// Lessons that ship with the app, built from apps/web/lessons by `node lessons/build.mjs`.
// Set NEXT_PUBLIC_LESSONS_FROM=api to read them from the backend instead.
const read = async (file: string) => {
  const res = await fetch(`/lessons/${file}.json`);
  if (!res.ok) throw Object.assign(new Error(`Lesson file ${file}: ${res.status}`), { response: { status: res.status } });
  return res.json();
};

export const builtInLessons = {
  getCurriculum: async () => ({ data: await read("curriculum") }),
  getTopicComponent: async (topicId: string) => ({ data: { component: await read(`topics/${Number(topicId)}`) } }),
} as ReturnType<typeof createFeedCurriculumsService>;
