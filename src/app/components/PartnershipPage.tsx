import { useState } from "react";
import type { PageType } from "../types/navigation";
import { PageHeader } from "./PageHeader";

const IMAGE_BASE = "https://nanocenter.id/dist/img/APC/collaborator";

interface Collaborator {
  name: string;
  affiliation: string;
  institution: string;
  institutionInitials: string;
  portrait: string;
  institutionLogo: string;
}

const collaborators: Collaborator[] = [
  {
    name: "Prof. Dr. Hj. Budi Mulyanti, M.Si.",
    affiliation:
      "Lecturer and Researcher at Electrical Engineering Education Department, Universitas Pendidikan Indonesia",
    institution: "Universitas Pendidikan Indonesia",
    institutionInitials: "UPI",
    portrait: `${IMAGE_BASE}/Prof%20Budi.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/UPI.png`,
  },
  {
    name: "Dr. Lilik Hasanah, S.Si., M.Si.",
    affiliation:
      "Lecturer and Researcher at Physics Department, Universitas Pendidikan Indonesia",
    institution: "Universitas Pendidikan Indonesia",
    institutionInitials: "UPI",
    portrait: `${IMAGE_BASE}/LILIK.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/UPI.png`,
  },
  {
    name: "Dr. Markus Diantoro, M.Si.",
    affiliation:
      "Lecturer and Researcher at Physics Education Department, State University of Malang",
    institution: "State University of Malang",
    institutionInitials: "UM",
    portrait: `${IMAGE_BASE}/Markus%20Diantoro.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/UM.png`,
  },
  {
    name: "Prof. Nandang Mufti, Ph.D.",
    affiliation:
      "Lecturer and Researcher at Physics Department, State University of Malang",
    institution: "State University of Malang",
    institutionInitials: "UM",
    portrait: `${IMAGE_BASE}/Nandang%20Mufti.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/UM.png`,
  },
  {
    name: "Dr. Eng. Muhammad Haris Mahyuddin, S.T., M.Eng.",
    affiliation: "Faculty of Industrial Engineering, Bandung Institute of Technology",
    institution: "Bandung Institute of Technology",
    institutionInitials: "ITB",
    portrait: `${IMAGE_BASE}/MuhammadHarisMahyuddin.jpeg`,
    institutionLogo: `${IMAGE_BASE}/logo/ITB.png`,
  },
  {
    name: "Dr. Yuly Kusumawati, M.Si.",
    affiliation:
      "Lecturer and Researcher at Chemistry Department, Sepuluh November Institute of Technology",
    institution: "Sepuluh November Institute of Technology",
    institutionInitials: "ITS",
    portrait: `${IMAGE_BASE}/yully.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/ITS.png`,
  },
  {
    name: "Dian Mart Shodiqin. S.Si., M.Si.",
    affiliation: "Lecturer and Researcher at Kalimantan Institute of Technology",
    institution: "Kalimantan Institute of Technology",
    institutionInitials: "ITK",
    portrait: `${IMAGE_BASE}/dian.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/ITK.png`,
  },
  {
    name: "Dra. I gusti Ayu Arwati, M.T., Ph.D.",
    affiliation:
      "Lecturer and Researcher at Mechanical Engineering Department, Mercu Buana University",
    institution: "Mercu Buana University",
    institutionInitials: "UMB",
    portrait: `${IMAGE_BASE}/gustiAyu.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/Mercu%20Buana.png`,
  },
  {
    name: "Dr. Lina Jaya Diguna",
    affiliation:
      "Lecturer and Researcher at Renewable Energy Engineering Department, Universitas Prasetiya Mulya",
    institution: "Universitas Prasetiya Mulya",
    institutionInitials: "UPM",
    portrait: `${IMAGE_BASE}/Lina%20Jaya%20Diguna.png`,
    institutionLogo: `${IMAGE_BASE}/logo/Prasetya%20Mulya.png`,
  },
  {
    name: "Assoc. Prof. Andrivo Rusydi",
    affiliation:
      "Lecturer and Researcher at Physics Department, National University of Singapore",
    institution: "National University of Singapore",
    institutionInitials: "NUS",
    portrait: `${IMAGE_BASE}/andrivo%20rusydi.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/NUS.png`,
  },
  {
    name: "Prof. Andrew Thye Shen Wee",
    affiliation:
      "Lecturer and Researcher at Physics Department, National University of Singapore",
    institution: "National University of Singapore",
    institutionInitials: "NUS",
    portrait: `${IMAGE_BASE}/andrew-wee-.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/NUS.png`,
  },
  {
    name: "Dr. Muhammad Danang Birowosuto",
    affiliation:
      "Researcher at Lukasiewicz Research Network-PORT Polish Center for Technology Development, Poland",
    institution:
      "Lukasiewicz Research Network-PORT Polish Center for Technology Development",
    institutionInitials: "PORT",
    portrait: `${IMAGE_BASE}/M.%20Danang%20Birowosuto.jfif`,
    institutionLogo: `${IMAGE_BASE}/logo/Lukasiewicz.png`,
  },
  {
    name: "Prof. Jizhou Jiang",
    affiliation:
      "School of Chemistry and Environmental Engineering Wuhan Institute of Technology",
    institution: "Wuhan Institute of Technology",
    institutionInitials: "WIT",
    portrait: `${IMAGE_BASE}/Dr._Jizhou_Jiang%2C_Ph.D..jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/Wuhan%20Institute%20of%20technology.png`,
  },
  {
    name: "Prof. Neng Li",
    affiliation:
      "State Key Laboratory of Silicate Materials for Architectures, Wuhan University of Technology",
    institution: "Wuhan University of Technology",
    institutionInitials: "WUT",
    portrait: `${IMAGE_BASE}/Neng-Li.jpg`,
    institutionLogo: `${IMAGE_BASE}/logo/Wuhan%20University%20of%20Technology.png`,
  },
  {
    name: "Dr. Astra Agus Pramana D.N., S.Si., M.Sc.",
    affiliation: "Lecturer and Researcher at Petroleum Engineering, Pertamina University",
    institution: "Pertamina University",
    institutionInitials: "UP",
    portrait: `${IMAGE_BASE}/Astra%20Agus.png`,
    institutionLogo: `${IMAGE_BASE}/logo/Univ%20Pertamina.png`,
  },
];

interface FallbackImageProps {
  src: string;
  alt: string;
  fallback: string;
  className: string;
}

function FallbackImage({ src, alt, fallback, className }: FallbackImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={`${alt} unavailable`}
        className={`${className} flex items-center justify-center bg-muted text-primary font-bold`}
      >
        {fallback}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}

function getInitials(name: string) {
  return name
    .replace(/^(?:(?:Assoc\.\s+Prof\.|Prof\.|Dr\.|Dra\.|Eng\.|Hj\.)\s*)+/, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

export function PartnershipPage({
  onNavigate,
}: {
  onNavigate: (page: PageType) => void;
}) {
  return (
    <main className="page-container py-16">
      <PageHeader title="Partnership">
        <p>
          We work with researchers at universities and institutes in Indonesia,
          Singapore, China and Poland. To propose a project, write to us.
        </p>
        <button
          type="button"
          onClick={() => onNavigate("contact")}
          className="btn mt-6 text-base"
        >
          Contact us
        </button>
      </PageHeader>

      <section aria-labelledby="collaborators-heading">
        <h2 id="collaborators-heading" className="mb-8">
          Collaborators
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
          {collaborators.map((collaborator) => (
            <article
              key={collaborator.name}
              className="flex items-start gap-5"
            >
                <FallbackImage
                  src={collaborator.portrait}
                  alt={`${collaborator.name}, APC research collaborator`}
                  fallback={getInitials(collaborator.name)}
                  className="w-20 h-20 rounded-full object-cover flex-shrink-0 border"
                />

                <div className="min-w-0 flex-1">
                  <h3>{collaborator.name}</h3>
                  <p className="mt-1 text-gray-600">
                    {collaborator.affiliation}
                  </p>
                </div>

                <FallbackImage
                  src={collaborator.institutionLogo}
                  alt={`${collaborator.institution} logo`}
                  fallback={collaborator.institutionInitials}
                  className="hidden h-12 w-12 flex-shrink-0 object-contain sm:block"
                />
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
