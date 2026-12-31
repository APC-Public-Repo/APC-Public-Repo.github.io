import { ArrowRight, ExternalLink } from 'lucide-react';
import bannerImg from '../../imports/Background_design__3_-1.png';
import type { PageType } from '../types/navigation';

interface HeroSectionProps {
  onNavigate: (page: PageType) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <div className="relative bg-primary overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={bannerImg}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 page-container py-16 md:py-24">
        <div className="max-w-3xl">
          <p className="text-[#7EC8F0] font-semibold tracking-widest text-sm uppercase mb-3">
            Nano Center Indonesia
          </p>
          <h1 className="text-white mb-4">
            Applied Physics and Chemistry
          </h1>
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            The Applied Physics and Chemistry (APC) group at Nano Center Indonesia (NCI), a research wing of PT Nanotech Indonesia Global Tbk, conducts nanotechnology research and development focusing on innovative product consultancy, nanomaterials characterization, and nano-based applications in semiconductor materials and petroleum extraction.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onNavigate('partnership')}
              className="btn hover:bg-white hover:text-primary"
            >
              Partnership
              <ArrowRight size={18} />
            </button>
            <a
              href="https://www.researchgate.net/lab/Applied-Physics-and-Chemistry-NCI-Arramel-Arramel"
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-white bg-transparent hover:bg-white hover:text-primary"
            >
              View on ResearchGate
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
