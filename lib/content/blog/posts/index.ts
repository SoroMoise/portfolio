import type { PostSource } from "../types";
import worldMarket from "./world-market";
import twelveTesters from "./twelve-testers";
import yearOneIntro from "./year-one-intro";
import tarifoLaunch from "./tarifo-launch";
import offlineFirst from "./offline-first";
import blocksPreview from "./blocks-preview";

/**
 * Every post, each in its own folder. On the same day, the one listed first
 * here comes first in the list. A folder that is not listed fails the build.
 */
export const sources: PostSource[] = [
  worldMarket,
  twelveTesters,
  yearOneIntro,
  tarifoLaunch,
  offlineFirst,
  blocksPreview,
];
