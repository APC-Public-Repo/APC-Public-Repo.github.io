import { useEffect, useState } from 'react';
import { PageHeader } from './PageHeader';
import { PublicationStats } from './PublicationsStats';

const BIBBASE_URL =
  'https://bibbase.org/show?bib=https%3A%2F%2Fbibbase.org%2Fzotero-group%2Ftobiashaposan%2F6590780';

// Wall clock, not real load progress. Raise it if BibBase gets slower.
const LOAD_TIMEOUT_MS = 15000;

export function PublicationsPage() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  // Bumping this remounts the iframe, which is the only way to retry it.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (status !== 'loading') return;

    const timer = setTimeout(() => setStatus('error'), LOAD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <main className="page-container py-16">
      <PageHeader title="Publications" />

      <PublicationStats />

      {/* Publications */}
      <section className="mt-16">
        <h2 className="mb-6">Publication list</h2>

        <div className="relative bg-white rounded-lg border overflow-hidden">

          {status === 'loading' && (
            <div className="absolute inset-0 flex flex-col items-center justify-start pt-20 bg-white z-10">
              <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-gray-600 font-medium">
                Loading publications...
              </p>
            </div>
          )}

          {status === 'error' && (
            <div className="absolute inset-0 flex flex-col items-center justify-start pt-20 bg-white z-10 px-6 text-center">
              <p className="text-primary font-semibold mb-2">
                The publication list did not load.
              </p>

              <p className="text-gray-600 mb-5 max-w-md">
                BibBase hosts the list and may be busy or blocked by your
                network. The citation numbers above stay accurate.
              </p>

              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setAttempt((n) => n + 1);
                    setStatus('loading');
                  }}
                  className="btn"
                >
                  Try again
                </button>

                <a
                  href={BIBBASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-secondary bg-white text-secondary hover:bg-muted"
                >
                  Open on BibBase
                </a>
              </div>
            </div>
          )}

          <iframe
            key={attempt}
            src={BIBBASE_URL}
            title="APC Research Publications"
            width="100%"
            height="1600"
            style={{ border: 'none' }}
            onLoad={() => setStatus('ready')}
            onError={() => setStatus('error')}
          />

        </div>
      </section>
    </main>
  );
}
