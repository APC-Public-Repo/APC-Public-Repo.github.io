import { patents } from "../content";
import type { Patent } from "../types/content";
import type { PageType } from "../types/navigation";
import { PageHeader } from "./PageHeader";
import { ResearchList } from "./ResearchList";

// DJKI prints dates as 31 Desember 2026. Anything unparseable prints as is.
function formatDate(date: string) {
  const parsed = new Date(date);

  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
}

function PatentField({ label, value }: { label: string; value: string }) {
  if (!value) return null;

  return (
    <div>
      <dt className="text-sm text-gray-600">
        {label}
      </dt>
      <dd className="text-gray-900">{value}</dd>
    </div>
  );
}

function PatentEntry({ patent }: { patent: Patent }) {
  const number = patent.patentNumber || patent.applicationNumber;

  return (
    <details className="group py-5">

      <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4">

        <div className="min-w-0">
          <h3 className="group-hover:text-secondary">
            {patent.title}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
            {number && <span className="font-mono">{number}</span>}
            {patent.type && <span>{patent.type}</span>}
            {patent.filingDate && (
              <span>Diterima {formatDate(patent.filingDate)}</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {patent.status && (
            <span className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-secondary">
              {patent.status}
            </span>
          )}

          <span className="text-sm text-gray-600 group-open:hidden">
            Lihat detail
          </span>
        </div>

      </summary>

      <dl className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <PatentField label="Nomor Permohonan" value={patent.applicationNumber} />
        <PatentField label="Nomor Paten" value={patent.patentNumber} />
        <PatentField
          label="Tanggal Penerimaan"
          value={formatDate(patent.filingDate)}
        />
        <PatentField
          label="Tanggal Publikasi"
          value={formatDate(patent.publicationDate)}
        />
        <PatentField label="Pemegang Paten" value={patent.holder} />
        <PatentField label="Jenis Paten" value={patent.type} />
        <PatentField label="Klasifikasi IPC" value={patent.ipc} />
        <PatentField label="Inventor" value={patent.inventors.join("; ")} />
      </dl>

      {patent.abstract && (
        <div className="mt-5">
          <h4 className="text-sm text-gray-600">
            Abstrak
          </h4>
          <p className="mt-1 max-w-prose leading-relaxed text-gray-900">
            {patent.abstract}
          </p>
        </div>
      )}

    </details>
  );
}

export function PortfolioPage({
  onNavigate,
}: {
  onNavigate: (page: PageType, slug?: string) => void;
}) {
  return (
    <main className="page-container py-16">

      <PageHeader title="Portfolio">
        What the group works on, and what it has filed.
      </PageHeader>

      <section className="mb-16">
        <h2 className="mb-6">Research Interests</h2>
        <ResearchList onNavigate={onNavigate} />
      </section>

      <section>

        <div className="mb-6">
          <h2>Patents</h2>
          <p className="mt-1 text-gray-600">
            Entries follow the DJKI patent register.
          </p>
        </div>

        {patents.length === 0 ? (
          <p className="text-gray-600">
            No patent entries are published yet.
          </p>
        ) : (
          <div className="divide-y border-y">
            {patents.map((patent) => (
              <PatentEntry key={patent.id} patent={patent} />
            ))}
          </div>
        )}

      </section>

    </main>
  );
}
