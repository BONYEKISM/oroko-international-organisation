import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowDown,
  ArrowRight,
  Building2,
  BookOpen,
  ClipboardList,
  FileText,
  Landmark,
  ScrollText,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DocumentCard } from "@/components/governance/DocumentCard";
import {
  getDocuments,
  sortGovernanceDocumentsByDate,
  type DocumentSummary,
} from "@/lib/dal/governance";
import { secondSessionMinutes } from "@/lib/governance-public-documents";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Documents",
  description:
    "Browse public minutes, official governance documents, resolutions, reports, and meeting resources from OROKO International.",
};

type DocumentCategory = {
  id: string;
  title: string;
  description: string;
  types: string[];
  icon: LucideIcon;
  accent: string;
};

const categories: DocumentCategory[] = [
  {
    id: "minutes",
    title: "Minutes",
    description: "Published records of General Assembly and governance meetings.",
    types: ["minutes"],
    icon: ClipboardList,
    accent: "text-blue-700 bg-blue-50 border-blue-100",
  },
  {
    id: "official-documents",
    title: "Official documents",
    description: "The constitution, statutes, bylaws, and adopted organizational policies.",
    types: ["constitution", "statute", "bylaw", "policy"],
    icon: Landmark,
    accent: "text-oroko-green bg-oroko-green/10 border-oroko-green/15",
  },
  {
    id: "official-administrative-documents",
    title: "Official Administrative Documents",
    description: "Official administrative records and documents published by the organization.",
    types: ["administrative_document"],
    icon: Building2,
    accent: "text-oroko-gold bg-oroko-gold/10 border-oroko-gold/20",
  },
  {
    id: "resolutions",
    title: "Resolutions & decisions",
    description: "Formal decisions and resolutions published by the organization.",
    types: ["resolution", "decision"],
    icon: ScrollText,
    accent: "text-oroko-gold bg-oroko-gold/10 border-oroko-gold/20",
  },
  {
    id: "reports",
    title: "Reports & publications",
    description: "Reports, financial publications, and committee documents.",
    types: ["report", "financial", "committee_document"],
    icon: BookOpen,
    accent: "text-violet-700 bg-violet-50 border-violet-100",
  },
  {
    id: "meeting-resources",
    title: "Agendas & resources",
    description: "Meeting agendas, forms, and other public resources.",
    types: ["agenda", "form", "other"],
    icon: FileText,
    accent: "text-slate-700 bg-slate-100 border-slate-200",
  },
];

export default async function DocumentsPage() {
  const publishedDocuments = await getDocuments({ publicOnly: true, limit: 100 });
  const existingMinutes = publishedDocuments.find(
    (document) => document.title === secondSessionMinutes.title,
  );
  const documents = sortGovernanceDocumentsByDate(
    existingMinutes
      ? publishedDocuments.map((document) =>
          document.id === existingMinutes.id
            ? { ...document, attachmentUrl: secondSessionMinutes.attachmentUrl }
            : document,
        )
      : [...publishedDocuments, secondSessionMinutes],
  );

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <section className="relative overflow-hidden rounded-sm bg-oroko-black px-6 py-12 sm:px-10 lg:px-14 lg:py-16 mb-12">
        <div className="oroko-pattern absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-9 bg-oroko-gold" />
            <span className="text-oroko-gold text-xs tracking-[0.3em] uppercase font-semibold">
              Public archive
            </span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            Documents &amp; Publications
          </h1>
          <p className="max-w-2xl text-white/65 leading-relaxed sm:text-lg">
            Access the public records and official resources of OROKO International.
            
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="/governance/constitution"
              className="inline-flex items-center gap-2 rounded-sm bg-oroko-gold px-5 py-3 text-xs font-bold uppercase tracking-wider text-oroko-black transition-colors hover:bg-oroko-gold-light"
            >
              <Landmark className="size-4" />
              Read the Constitution
            </Link>
            <Link
              href="/governance/assembly"
              className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
            >
              General Assembly
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="archive-categories" className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <p className="text-oroko-gold text-[11px] tracking-[0.25em] uppercase font-semibold mb-2">
              Browse the archive
            </p>
            <h2 id="archive-categories" className="font-heading text-3xl font-bold text-oroko-black">
              Find a document
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            {documents.length} public {documents.length === 1 ? "document" : "documents"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {categories.map(({ id, title, description, types, icon: Icon, accent }) => {
            const count = documents.filter((document) => types.includes(document.type)).length;
            return (
              <Link
                key={id}
                href={`#${id}`}
                className="group rounded-sm border border-border bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-oroko-gold/40 hover:shadow-sm"
              >
                <span className={`mb-4 inline-flex rounded-sm border p-2.5 ${accent}`}>
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <h3 className="font-heading text-lg font-bold text-oroko-black">{title}</h3>
                <p className="mt-2 min-h-12 text-xs leading-relaxed text-muted-foreground">
                  {description}
                </p>
                <span className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{count} {count === 1 ? "item" : "items"}</span>
                  <ArrowDown className="size-3.5 transition-transform group-hover:translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="space-y-12">
        {categories.map(({ id, title, description, types, icon: Icon, accent }) => {
          const sectionDocuments = documents.filter((document) => types.includes(document.type));
          return (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-8">
              <div className="mb-5 flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-start">
                <span className={`inline-flex shrink-0 rounded-sm border p-2.5 ${accent}`}>
                  <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <div>
                  <h2 id={`${id}-heading`} className="font-heading text-2xl sm:text-3xl font-bold text-oroko-black">
                    {title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                </div>
                {id === "meeting-resources" && (
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-oroko-green transition-colors hover:text-oroko-gold sm:ml-auto sm:mt-1"
                  >
                    <ArrowLeft className="size-4" />
                    Back to homepage
                  </Link>
                )}
              </div>
              {sectionDocuments.length > 0 ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {sectionDocuments.map((document: DocumentSummary) => (
                    <DocumentCard key={document.id} doc={document} />
                  ))}
                </div>
              ) : (
                <div className="rounded-sm border border-dashed border-border bg-white/60 px-5 py-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    No {title.toLowerCase()} have been published yet. Please check back for updates.
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
