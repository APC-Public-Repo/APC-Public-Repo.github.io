import { ArrowLeft, Download } from "lucide-react";
import {
  assetUrl,
  findPerson,
  researchInterests,
} from "../content";
import type { PageType } from "../types/navigation";

type Navigate = (page: PageType, slug?: string) => void;

function PersonChip({ name, lead }: { name: string; lead?: boolean }) {
  const person = findPerson(name);

  return (
    <div className="flex items-center gap-3">

      {person?.photo ? (
        <img
          src={assetUrl(person.photo)}
          alt={name}
          className="h-10 w-10 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-bold text-secondary">
          {name.slice(0, 1).toUpperCase()}
        </div>
      )}

      <div className="min-w-0">
        <p className="font-semibold text-primary">{name}</p>
        <p className="text-sm text-gray-600">
          {lead ? "Lead" : (person?.role ?? "Member")}
        </p>
      </div>

    </div>
  );
}

export function ResearchPage({
  slug,
  onNavigate,
}: {
  slug?: string;
  onNavigate: Navigate;
}) {
  const interest = researchInterests.find((item) => item.slug === slug);

  if (!interest) {
    return (
      <main className="page-container py-16">

        <h1>
          That research interest is not here
        </h1>

        <p className="mt-4 text-gray-600">
          It may have been renamed or unpublished.
        </p>

        <button
          type="button"
          onClick={() => onNavigate("portfolio")}
          className="btn mt-8"
        >
          Back to Portfolio
        </button>

      </main>
    );
  }

  // One paragraph per blank line, the way the Body field is written.
  const paragraphs = interest.body.split(/\n\s*\n/).filter(Boolean);

  return (
    <main className="page-container py-16">

      <button
        type="button"
        onClick={() => onNavigate("portfolio")}
        className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary"
      >
        <ArrowLeft size={16} />
        Portfolio
      </button>

      <h1 className="mt-6">
        {interest.title}
      </h1>

      {interest.summary && (
        <p className="mt-4 max-w-prose text-lg leading-relaxed text-gray-600">
          {interest.summary}
        </p>
      )}

      {interest.headline && (
        <img
          src={assetUrl(interest.headline)}
          alt={interest.title}
          className="mt-10 w-full rounded-lg object-cover"
        />
      )}

      {paragraphs.length > 0 && (
        <div className="mt-10 max-w-prose space-y-6 text-gray-700 leading-relaxed">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      )}

      {(interest.lead || interest.members.length > 0) && (
        <section className="mt-12">

          <h2>
            People
          </h2>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {interest.lead && <PersonChip name={interest.lead} lead />}
            {interest.members.map((member) => (
              <PersonChip key={member} name={member} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => onNavigate("people")}
            className="mt-6 font-medium text-secondary hover:text-primary"
          >
            See the whole group
          </button>

        </section>
      )}

      {interest.attachments.length > 0 && (
        <section className="mt-12">

          <h2>
            Files
          </h2>

          <ul className="mt-4 max-w-prose space-y-3">
            {interest.attachments.map((file) => (
              <li key={file.path}>
                <a
                  href={assetUrl(file.path)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-lg border bg-white px-4 py-3 text-sm text-primary transition-colors hover:border-secondary"
                >
                  <Download size={16} className="text-secondary" />
                  {file.name}
                </a>
              </li>
            ))}
          </ul>

        </section>
      )}

    </main>
  );
}
