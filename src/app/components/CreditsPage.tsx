import { PageHeader } from "./PageHeader";

export function CreditsPage() {
  return (
    <main className="page-container py-16">

      <PageHeader title="Credits">
        Acknowledgement for the redesign of www.apcresearch.org.
      </PageHeader>

      {/* Body */}
      <div>
        <div className="max-w-prose text-gray-700 leading-relaxed space-y-6 [&_a]:text-secondary [&_a]:underline">
          <p>
            The user interface of this website (limited to the domain of <code>apcresearch.org</code> and not including the subdomains or related pages) was redesigned and optimalised by the following: (1) Adisty Ramadhani [<a href="https://github.com/Chutoro2104">GitHub</a>] [<a href="https://www.linkedin.com/in/adisty-ramadhani-710800427">LinkedIn</a>],
            (2) R. S. Hidayana,
            (3) Syaifudin, and
            (4) N. D. Mareten,
            as part of their assignment of Software Engineering project course of the S1-Informatika (Bachelor's Degree in Computer Science) of the Universitas Bina Sarana Informatika Pontianak.
          </p>
          <p>
            We are grateful for their contribution and excellent work on the design process and integration to our work environment.
          </p>
          <p>The source code of this website is available for audit at this <a href="https://github.com/APC-Public-Repo/apc-public-repo.github.io">GitHub repository</a>.</p>
        </div>

      </div>
    </main>
  );
}
