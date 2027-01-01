import api from "@/configs/axios";

// Import all service creators
import { createAuthService } from "@core-services/auth";
import { createUploadService } from "@core-services/upload";

// Feed services
import { createFeedExerciseService } from "@core-services/feed/exercises";
import { createFeedForumService } from "@core-services/feed/forums";
import { createFeedCurriculumsService } from "@core-services/feed/curriculums";
import { builtInLessons } from "./lessons";
import { createFeedForumCommentService } from "@core-services/feed/forum-comments";
import { createFeedForumReplyService } from "@core-services/feed/forum-replies";
import { createFeedSearchForumService } from "@core-services/feed/search/forums";
import { createFeedBooksService } from "@core-services/feed/books";

// Me services
import { createMeBlogService } from "@core-services/me/blogs";
import { createMeAiService } from "@core-services/me/ai";
import { createMeExerciseService } from "@core-services/me/exercises";
import { createMeFollowService } from "@core-services/me/follow";
import { createMeForumService } from "@core-services/me/forums";
import { createMeForumCommentService } from "@core-services/me/forum-comments";
import { createMeForumReplyService } from "@core-services/me/forum-replies";
import { createMeLastAccessedService } from "@core-services/me/last-accessed";

// User services
import { createUserBlogService } from "@core-services/user/blogs";
import { createUserForumService } from "@core-services/user/forums";
import { createUserProfileService } from "@core-services/user/profile";

// Create service instances with the axios instance
export const authService = createAuthService(api);
export const uploadService = createUploadService(api);

// Feed services
export const feedExerciseService = createFeedExerciseService(api);
export const feedForumService = createFeedForumService(api);
export const feedCurriculumsService =
  process.env.NEXT_PUBLIC_LESSONS_FROM === "api" ? createFeedCurriculumsService(api) : builtInLessons;
export const feedForumCommentService = createFeedForumCommentService(api);
export const feedForumReplyService = createFeedForumReplyService(api);
export const feedSearchForumService = createFeedSearchForumService(api);
export const feedBooksService = createFeedBooksService(api);

// Me services
export const meBlogService = createMeBlogService(api);
export const meAiService = createMeAiService(api);
export const meExerciseService = createMeExerciseService(api);
export const meFollowService = createMeFollowService(api);
export const meForumService = createMeForumService(api);
export const meForumCommentService = createMeForumCommentService(api);
export const meForumReplyService = createMeForumReplyService(api);
export const meLastAccessedService = createMeLastAccessedService(api);

// User services
export const userBlogService = createUserBlogService(api);
export const userForumService = createUserForumService(api);
export const userProfileService = createUserProfileService(api);

