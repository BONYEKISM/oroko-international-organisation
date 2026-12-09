export const GOVERNANCE_DOCUMENT_TYPES = [
  "constitution",
  "administrative_document",
  "bylaw",
  "policy",
  "report",
  "minutes",
  "form",
  "financial",
  "committee_document",
  "resolution",
  "decision",
  "agenda",
  "statute",
  "other",
] as const;

export type GovernanceDocumentType = (typeof GOVERNANCE_DOCUMENT_TYPES)[number];

export const GOVERNANCE_DOCUMENT_TYPE_LABELS: Record<GovernanceDocumentType, string> = {
  constitution: "Constitution",
  administrative_document: "Official Administrative Document",
  bylaw: "By-law",
  policy: "Policy",
  report: "Report",
  minutes: "Minutes",
  form: "Form",
  financial: "Financial document",
  committee_document: "Committee document",
  resolution: "Resolution",
  decision: "Decision",
  agenda: "Agenda",
  statute: "Statute",
  other: "Other resource",
};

export function isGovernanceDocumentType(type: string): type is GovernanceDocumentType {
  return Object.hasOwn(GOVERNANCE_DOCUMENT_TYPE_LABELS, type);
}
