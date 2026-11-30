/**
 * Shared shape of the legal documents shown in the app (Privacy Policy,
 * Terms of Use). Each document is transcribed into these blocks so
 * components/privacyPolicyContent.tsx can format it.
 */

export type PolicyRun = { text: string; bold?: boolean };

export type PolicyBlock =
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "paragraph"; runs: PolicyRun[] }
  | { type: "item"; marker: string; text: string }
  | { type: "bullet"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "definitions"; items: { term: string; meaning: string }[] };

export type LegalDocumentHeader = {
  title: string;
  brand: string;
  taglines: string[];
  details: { label: string; value: string }[];
};
