import { z } from "astro/zod";

const ym = z.string().regex(/^\d{4}(-\d{2})?$/, "expected YYYY or YYYY-MM");

export const profileSchema = z.object({
  name: z.string(),
  bibName: z.string().optional(),
  title: z.string(),
  affiliation: z.string(),
  supervisor: z.string().optional(),
  advisor: z.string().optional(),
  tagline: z.string(),
  /** "why this PhD" paragraphs (the About section; the charts sit between the first and second paragraph) */
  whyMarkdown: z.string(),
  /** short background paragraphs (experience, teaching) */
  backgroundMarkdown: z.string(),
  skills: z.array(z.string()).default([]),
  email: z.email(),
  emailAlt: z.email().optional(),
  links: z.object({
    github: z.string().optional(),
    linkedin: z.string().optional(),
    scholar: z.string().optional(),
    orcid: z.string().optional(),
    cv: z.string().optional(),
  }),
  /** research interests, shown as chips above the education timeline */
  interests: z.array(z.string()).default([]),
});

export const experienceSchema = z.array(
  z.object({
    org: z.string(),
    role: z.string(),
    start: ym,
    end: ym.optional(),
    description: z.string(),
  }),
);

export const educationSchema = z.array(
  z.object({
    degree: z.string(),
    org: z.string(),
    start: ym,
    end: ym.optional(),
    grade: z.string().optional(),
    description: z.string().optional(),
  }),
);

export const newsSchema = z.array(
  z.object({
    /** small chip shown instead of a date: talk, paper, award, … */
    label: z.string(),
    text: z.string(),
    link: z.url().optional(),
    linkText: z.string().optional(),
  }),
);

export type Profile = z.infer<typeof profileSchema>;
export type Role = z.infer<typeof experienceSchema>[number];
