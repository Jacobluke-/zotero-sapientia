import { z } from "zod";

const text = z.string().trim().min(1).max(4000);
const title = z.string().trim().min(1).max(240);
const id = z.string().trim().min(1).max(80);
const key = z.string().regex(/^[A-Z0-9]{8}$/);
const excerpt = z.strictObject({
  page: z.number().int().positive(),
  quote: text,
});
const excerpts = z.array(excerpt).min(1).max(12);

export const wikiProposalSchema = z.strictObject({
  paperTitle: title.describe(
    "The paper title in English. Translate a non-English title faithfully.",
  ),
  summary: text,
  findings: z
    .array(z.strictObject({ text, evidence: excerpts }))
    .min(1)
    .max(50),
  concepts: z
    .array(
      z.strictObject({
        id,
        existingKey: key.optional(),
        title,
        definition: text.describe(
          "The complete English definition and cumulative source synthesis, including supported disagreements and limitations.",
        ),
        aliases: z.array(title).max(20),
        evidence: excerpts,
      }),
    )
    .min(1)
    .max(30),
  relationships: z
    .array(
      z.strictObject({
        from: id,
        to: id,
        label: title,
        evidence: excerpts,
      }),
    )
    .max(100),
});

export type WikiExcerpt = z.infer<typeof excerpt>;
export type WikiProposal = z.infer<typeof wikiProposalSchema>;

export interface WikiEvidence extends WikiExcerpt {
  attachmentKey: string;
  url: string;
}

export interface WikiFinding {
  text: string;
  evidence: WikiEvidence[];
}

export interface WikiLink {
  targetKey: string;
  label: string;
  evidence: WikiEvidence[];
}

export interface WikiPage {
  key: string;
  kind: "paper" | "concept";
  title: string;
  summary: string;
  aliases: string[];
  findings: WikiFinding[];
  links: WikiLink[];
}

export interface WikiSource {
  libraryID: number;
  paperKey: string;
  attachmentKey: string;
  pages: { page: number; text: string }[];
}
