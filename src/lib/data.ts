import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parse } from "yaml";
import {
  educationSchema,
  experienceSchema,
  newsSchema,
  type Profile,
  profileSchema,
} from "./schemas";

const read = (p: string) => readFileSync(resolve(process.cwd(), "src", p), "utf8");

function load<T>(file: string, schema: { parse: (v: unknown) => T }): T {
  try {
    return schema.parse(parse(read(file)));
  } catch (e) {
    throw new Error(`Invalid content in src/${file}:\n${e instanceof Error ? e.message : e}`);
  }
}

export const profile: Profile = load("data/profile.yaml", profileSchema);
export const education = load("content/education.yaml", educationSchema);
export const experience = load("content/experience.yaml", experienceSchema);
export const news = load("content/news.yaml", newsSchema);
