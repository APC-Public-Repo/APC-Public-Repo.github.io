import { FileText } from "lucide-react";
import { assetUrl, researchInterests } from "../content";
import type { PageType } from "../types/navigation";

export function ResearchList({
  onNavigate,
}: {
  onNavigate: (page: PageType, slug?: string) => void;
}) {
  if (researchInterests.length === 0) {
    return (
      <p className="text-gray-600">
        The research interests are being updated. Please check back soon.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {researchInterests.map((interest) => (
        <button
          key={interest.id}
          type="button"
          onClick={() => onNavigate("research", interest.slug)}
          className="group flex flex-col overflow-hidden rounded-lg border bg-white text-left transition-colors hover:border-secondary"
        >
          {interest.headline && (
            <img
              src={assetUrl(interest.headline)}
              alt=""
              className="h-44 w-full object-cover"
            />
          )}

          <div className="p-6">
            <h3 className="group-hover:text-secondary">{interest.title}</h3>

            {interest.summary && (
              <p className="mt-2 text-gray-600">{interest.summary}</p>
            )}

            {interest.lead && (
              <p className="mt-4 text-sm text-gray-600">
                Led by {interest.lead}
              </p>
            )}

            {interest.attachments.length > 0 && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-gray-600">
                <FileText size={14} />
                {interest.attachments.length} file
                {interest.attachments.length > 1 ? "s" : ""}
              </p>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
