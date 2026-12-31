import type { PageType } from "../types/navigation";

export function Footer({ onNavigate }: { onNavigate: (page: PageType) => void }) {
  return (
    <footer className="bg-primary text-white">
      <div className="page-container py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 mb-12">

          {/* Connect With Us */}
          <div>
            <h3 className="text-base text-white mb-4">
              Connect with us
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("contact")}
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
              <li>
                <a href="https://nig.co.id/" className="text-white/80 hover:text-white transition-colors text-sm">
                  Parent company
                </a>
              </li>
              <li>
                <a href="https://management.apcresearch.org/" className="text-white/80 hover:text-white transition-colors text-sm">
                  Internal management documentation
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media Accounts */}
          <div>
            <h3 className="text-base text-white mb-4">
              Social media
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="https://www.researchgate.net/lab/Applied-Physics-and-Chemistry-NCI-Arramel-Arramel" className="text-white/80 hover:text-white transition-colors text-sm">
                  ResearchGate
                </a>
              </li>
              <li>
                <a href="https://x.com/APC_NCI" className="text-white/80 hover:text-white transition-colors text-sm">
                  X/Twitter
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/nano-center-indonesia" className="text-white/80 hover:text-white transition-colors text-sm">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/apc.nanocenter/" className="text-white/80 hover:text-white transition-colors text-sm">
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-base text-white mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="https://management.apcresearch.org/apc-privacy-policy" className="text-white/80 hover:text-white transition-colors text-sm">
                  Privacy policy
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="text-white/80 text-sm space-y-1">
            <p>Yayasan Pusat Penelitian dan Pengembangan Nanoteknologi Indonesia</p>
            <p>Gd. Nanoplex, Jl. Raya Puspiptek A12, Tangerang Selatan 15314, Indonesia</p>
            <button
              type="button"
              onClick={() => onNavigate("credits")}
              className="mt-3 text-white/80 underline hover:text-white transition-colors"
            >
              Credits
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
