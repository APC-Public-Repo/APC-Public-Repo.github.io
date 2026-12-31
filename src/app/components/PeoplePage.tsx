import { Mail } from "lucide-react";
import piImage from "../../imports/Arramel.jpg";
import scholarLogo from "../../imports/google-scholar.svg";
import linkedinLogo from "../../imports/linkedin.svg";
import orcidLogo from "../../imports/orcid.svg";
import { assetUrl, people } from "../content";
import type { Person, PersonGroup } from "../types/content";
import type { PageType } from "../types/navigation";
import { PageHeader } from "./PageHeader";

// Section order on the page. A group with no rows is skipped.
const GROUPS: { group: PersonGroup; heading: string }[] = [
  {
    group: "PI",
    heading: "Principal Investigator",
  },
  {
    group: "Team",
    heading: "Team",
  },
  {
    group: "Intern",
    heading: "Interns",
  },
  {
    group: "Alumni",
    heading: "Alumni",
  },
];

const initials = (name: string) =>
  name
    .split(",")[0] // drop degrees: "Arramel, Ph.D."
    .replace(/[^A-Za-z\s]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

function PersonCard({ person }: { person: Person }) {
  const links = [
    { href: person.scholar, logo: scholarLogo, label: "Google Scholar" },
    { href: person.orcid, logo: orcidLogo, label: "ORCID" },
    { href: person.linkedin, logo: linkedinLogo, label: "LinkedIn" },
  ].filter((link) => link.href);

  // The PI portrait ships with the site, so an empty CMS photo still shows it.
  const photo = person.photo
    ? assetUrl(person.photo)
    : person.group === "PI"
      ? piImage
      : "";

  return (
    <div className="flex items-start gap-5">

      {photo ? (
        <img
          src={photo}
          alt={person.name}
          className="w-20 h-20 flex-shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="w-20 h-20 flex-shrink-0 rounded-full bg-muted text-secondary text-2xl font-bold flex items-center justify-center">
          {initials(person.name) || "APC"}
        </div>
      )}

      <div className="min-w-0">
      <h3>
        {person.name}
      </h3>

      {person.role && (
        <p className="mt-1 text-sm font-medium text-secondary">
          {person.role}
        </p>
      )}

      {person.affiliation && (
        <p className="mt-1 text-sm text-gray-600">
          {person.affiliation}
        </p>
      )}

      {person.bio && (
        <p className="mt-3 text-gray-700">
          {person.bio}
        </p>
      )}

      {(links.length > 0 || person.email) && (
        <div className="mt-3 flex items-center gap-4">

          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${person.name} on ${link.label}`}
            >
              <img
                src={link.logo}
                alt={link.label}
                className="w-6 h-6 object-contain"
              />
            </a>
          ))}

          {person.email && (
            <a
              href={`mailto:${person.email}`}
              aria-label={`Email ${person.name}`}
              className="text-gray-600 hover:text-secondary transition-colors"
            >
              <Mail size={22} />
            </a>
          )}

        </div>
      )}
      </div>

    </div>
  );
}

export function PeoplePage({
  onNavigate,
}: {
  onNavigate: (page: PageType) => void;
}) {
  return (
    <main className="page-container py-16">

      <PageHeader title="People" />

      {GROUPS.map(({ group, heading }) => {
        const members = people.filter((person) => person.group === group);

        if (members.length === 0) return null;

        return (
          <section key={group} className="mb-16">

            <div className="mb-8">
              <h2>
                {heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {members.map((person) => (
                <PersonCard key={person.id} person={person} />
              ))}
            </div>

            {group === "PI" && (
              <button
                type="button"
                onClick={() => onNavigate("pi")}
                className="btn mt-6"
              >
                Read the full profile
              </button>
            )}

          </section>
        );
      })}

      {people.length === 0 && (
        <p className="text-gray-600">
          The directory is being updated. Please check back soon.
        </p>
      )}

    </main>
  );
}
