import piImage from "../../imports/Arramel.jpg";

import orcidLogo from "../../imports/orcid.svg";
import scholarLogo from "../../imports/google-scholar.svg";
import rgLogo from "../../imports/researchgate.svg";
import linkedinLogo from "../../imports/linkedin.svg";
import { PageHeader } from "./PageHeader";

const profiles = [
  {
    label: "ORCID",
    logo: orcidLogo,
    href: "https://orcid.org/0000-0003-4125-6099",
  },
  {
    label: "Google Scholar",
    logo: scholarLogo,
    href: "https://scholar.google.co.jp/citations?user=WNCf7lIAAAAJ&hl=en",
  },
  {
    label: "ResearchGate",
    logo: rgLogo,
    href: "https://www.researchgate.net/profile/Arramel-Arramel",
  },
  {
    label: "LinkedIn",
    logo: linkedinLogo,
    href: "https://www.linkedin.com/in/arramel-arramel-b9295721/",
  },
];

export function PIPage() {
  return (
    <main className="page-container py-16">
      <PageHeader title="Arramel, Ph.D.">
        Principal Investigator. Research &amp; Development Manager, PT. Nanotech
        Indonesia Global Tbk.
      </PageHeader>

      <div className="grid gap-10 md:grid-cols-[16rem_1fr]">
        <div>
          <img
            src={piImage}
            alt="Arramel, Ph.D."
            className="aspect-square w-64 rounded-lg object-cover"
          />

          <ul className="mt-6 space-y-3">
            {profiles.map(({ label, logo, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 font-medium text-secondary hover:text-primary"
                >
                  <img src={logo} alt="" className="h-6 w-6 object-contain" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="max-w-prose space-y-6 leading-relaxed text-gray-700">
          <p>
            Arramel was born in Bandung, Indonesia. He spent his childhood and
            entire formal education in the capital of West Java Province. He
            pursued his Bachelor's degree at Bandung Institute of Technology
            (1999–2003), graduating Cum Laude under the supervision of Prof.
            Djulia Onggo. He later completed the Nanoscience Topmaster Programme
            at the University of Groningen under Prof. Thom Palstra before
            earning his Ph.D. in the Physics of Nanodevices under the
            supervision of Prof. Bart Van Wees and Prof. Ben L. Feringa.
          </p>

          <p>
            He continued STM-based research under Prof. Tsuyoshi Hasegawa from
            2013–2015 and later joined the National University of Singapore as a
            Research Fellow in Prof. Andrew T. S. Wee's group. From August 2021
            to January 2022, he served as Scientist II at IMRE (A*STAR),
            contributing to the revival of the four-probe LT-STM setup.
          </p>

          <p>
            Since March 2022, he has served as Research &amp; Development
            Manager at PT. Nanotech Indonesia Global Tbk, where he established
            and currently leads the Applied Physics and Chemistry Research
            Group.
          </p>
        </div>
      </div>
    </main>
  );
}
