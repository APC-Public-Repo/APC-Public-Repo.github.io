import { useState, type ReactNode } from 'react';
import { Send, Linkedin, Instagram } from 'lucide-react';
import { PageHeader } from './PageHeader';

const CONTACT_EMAIL = 'apc.nanocenter@gmail.com';

// Keeps the mailto URL inside the length mail clients accept.
const MESSAGE_LIMIT = 1200;

const inquiryTypes = [
  'General Inquiry',
  'Research Collaboration',
  'Partnership Proposal',
  'Media & Press',
  'Student / Joining the Lab',
  'Technical Support',
  'Other',
];

const socials = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/nano-center-indonesia' },
  { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/apc.nanocenter/' },
];

const emptyForm = { name: '', email: '', institution: '', type: '', message: '' };

const fieldClass =
  'w-full rounded-lg border border-gray-400 bg-white px-4 py-2.5 placeholder-gray-500 focus:border-secondary focus:outline-none focus:ring-1 focus:ring-secondary';

const linkClass = 'font-medium text-secondary hover:text-primary';

// The label wraps its control, which ties the two together for screen readers.
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-primary">{label}</span>
      {children}
    </label>
  );
}

export function ContactPage() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<'editing' | 'handedOff'>('editing');

  const bind = (key: keyof typeof emptyForm) => ({
    value: form[key],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => setForm({ ...form, [key]: e.target.value }),
    className: fieldClass,
  });

  // This site has no backend, so the visitor mail client sends the message.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const body = [
      'Name: ' + form.name,
      'Email: ' + form.email,
      'Institution: ' + (form.institution || '-'),
      'Inquiry type: ' + form.type,
      '',
      form.message,
    ].join('\n');

    const subject = encodeURIComponent('[Website] ' + form.type);

    window.location.href =
      'mailto:' + CONTACT_EMAIL + '?subject=' + subject + '&body=' + encodeURIComponent(body);

    setStatus('handedOff');
  };

  return (
    <main className="page-container py-16">
      <PageHeader title="Contact">
        Collaborations, lab visits and student applications all start here.
      </PageHeader>

      <div className="grid gap-12 lg:grid-cols-5">
        <div className="space-y-10 lg:col-span-2">
          <section>
            <h2 className="mb-4">Reach us</h2>
            <dl className="space-y-4">
              <div>
                <dt className="text-sm text-gray-600">Email</dt>
                <dd><a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a></dd>
              </div>
              <div>
                <dt className="text-sm text-gray-600">Phone</dt>
                <dd><a href="tel:+622175791652" className={linkClass}>+62 21 7579 1652</a></dd>
              </div>
              <div>
                <dt className="text-sm text-gray-600">Address</dt>
                <dd>
                  Gd. Nanoplex, Jl. Raya Puspiptek A12<br />
                  Tangerang Selatan, Banten 15314<br />
                  Indonesia<br />
                  <a
                    href="https://maps.google.com/?q=Nano+Center+Indonesia+Puspiptek+Tangerang"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Open in Google Maps
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section>
            <h2 className="mb-4">Office hours</h2>
            <dl className="grid max-w-sm grid-cols-2 gap-y-2">
              <dt className="text-gray-600">Monday to Friday</dt>
              <dd>08:00 to 17:00 WIB</dd>
              <dt className="text-gray-600">Saturday</dt>
              <dd>09:00 to 13:00 WIB</dd>
              <dt className="text-gray-600">Sunday</dt>
              <dd>Closed</dd>
            </dl>
          </section>

          <section>
            <h2 className="mb-4">Follow us</h2>
            <div className="flex gap-6">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  <Icon size={18} />
                  {label}
                </a>
              ))}
            </div>
          </section>
        </div>

        <section className="lg:col-span-3">
          {status === 'handedOff' ? (
            <>
              <h2 className="mb-4">Your draft is ready</h2>
              <p className="max-w-prose text-gray-700">
                Your mail app just opened with this message addressed to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a>.
                Press send there and we reply within 2 to 3 business days.
              </p>
              <p className="mt-3 max-w-prose text-gray-700">
                Nothing opened? Write to that address directly.
              </p>
              <button
                type="button"
                onClick={() => { setStatus('editing'); setForm(emptyForm); }}
                className="btn mt-6"
              >
                Write another message
              </button>
            </>
          ) : (
            <>
              <h2 className="mb-4">Send a message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name *">
                    <input type="text" required autoComplete="name" {...bind('name')} />
                  </Field>
                  <Field label="Email *">
                    <input type="email" required autoComplete="email" placeholder="you@example.com" {...bind('email')} />
                  </Field>
                </div>

                <Field label="Institution or organization">
                  <input type="text" autoComplete="organization" {...bind('institution')} />
                </Field>

                <Field label="Inquiry type *">
                  <select required {...bind('type')}>
                    <option value="">Select a topic</option>
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </Field>

                <div>
                  <Field label="Message *">
                    <textarea required rows={6} maxLength={MESSAGE_LIMIT} {...bind('message')} />
                  </Field>
                  <p className="mt-1 text-right text-sm text-gray-600">
                    {form.message.length} / {MESSAGE_LIMIT}
                  </p>
                </div>

                <button type="submit" className="btn">
                  Open in mail app <Send size={16} />
                </button>

                <p className="text-sm text-gray-600">
                  This opens a prefilled draft in your own mail app.
                </p>
              </form>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
