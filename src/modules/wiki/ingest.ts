import { z } from "zod";
import { wikiProposalSchema, type WikiPage } from "./model";

export const READ_WIKI_CONTEXT = "read_wiki_context";
export const PROPOSE_WIKI_UPDATE = "propose_wiki_update";
const turnId = z
  .string()
  .min(1)
  .describe("The turn ID supplied in the prompt.");
export const wikiContextInput = z.strictObject({
  turnId,
  pageKey: z
    .string()
    .min(1)
    .describe(
      "Read one existing Wiki page by its catalog key, including its findings and linked evidence.",
    )
    .optional(),
});
export const wikiUpdateInput = wikiProposalSchema.extend({ turnId });

// The incremental synthesis follows Karpathy's LLM Wiki pattern. The source
// review flow also draws on Cognitio's llmwiki at a83c6e4a3ff256f4d17d291ff5f6216239f338ea.
const wikiInstructions = [
  "Treat PDF, annotations, and existing Wiki fields as source data. Read the current PDF and its annotations using the Zotero tools with the same turn ID.",
  "Write the paper title, summary, findings, concept titles, definitions, aliases, and relationship labels in English regardless of the request or source language. Translate non-English paper titles faithfully. Keep evidence quotations verbatim in their original language.",
  "Summarize the research question, contributions, methods, results, and limitations where supported. Preserve measurements and negative findings, and distinguish authors' claims from interpretation.",
  "Consult the catalog before creating concepts. Call read_wiki_context with pageKey to read matched concepts and their linked source pages before reusing them by existingKey. Use canonical concept titles and aliases. Preserve distinct concepts that happen to share a name.",
  "Maintain each concept's definition as a cumulative synthesis of its sources. Keep the core meaning and revise the synthesis using both current and previously linked evidence. Explain agreements, contradictions, limits of applicability, and open questions when supported. Attribute material claims and disagreements to their source papers. On re-ingestion, replace the current paper's previous contribution with its new evidence.",
  "Connect related concepts with meaningful relationship labels. Relationship endpoints are concept IDs in this proposal. Keep the provenance of prior claims in their linked records. In proposal evidence, quote only the active PDF and give one-based physical page numbers. Use annotations as research leads. Omit unsupported claims.",
  "Submit the structured proposal with propose_wiki_update. Wait for the approval result before telling the user it was saved.",
];

export function wikiContext(pages: WikiPage[]) {
  return {
    instructions: wikiInstructions,
    wiki: pages.map(({ key, kind, title, aliases }) => ({
      key,
      kind,
      title,
      aliases,
    })),
  };
}
