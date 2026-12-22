import type { LegalDoc } from './terms-content';

export function LegalArticle({ doc, lang }: { doc: LegalDoc; lang: 'el' | 'en' }) {
  return (
    <article className={lang === 'el' ? 'legal-el' : 'legal-en'} lang={lang}>
      <p className="legal-lang-label">{doc.langLabel}</p>
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-xs font-bold uppercase tracking-widest mb-6">
          {doc.badge}
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
          {doc.title1} <span className="text-[#00E676]">{doc.title2}</span>
        </h1>
        <p className="text-gray-500">{doc.updated}</p>
      </div>

      <div className="space-y-12 text-gray-300 leading-relaxed">
        {doc.changes ? (
          <section
            id={doc.changes.anchor}
            className="scroll-mt-8 rounded-2xl border border-[#00E676]/30 bg-[#00E676]/[0.06] p-6"
          >
            <h2 className="text-2xl font-bold text-white mb-5">{doc.changes.title}</h2>
            <div className="space-y-6">
              {doc.changes.groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-lg font-bold text-[#00E676]">{group.title}</h3>
                  <p className="text-sm text-gray-400 mb-2">{group.note}</p>
                  <ul className="list-disc pl-6 space-y-1.5 marker:text-[#00E676]">
                    {group.items.map((item) => (
                      <li key={item.label ?? item.text}>
                        {item.label ? <strong className="text-white">{item.label}:</strong> : null} {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-gray-400">
              {doc.changes.footnote}{' '}
              <a href="/privacy" className="text-[#00E676] hover:underline">
                {doc.changes.privacyLink}
              </a>
              .
            </p>
          </section>
        ) : null}

        {doc.intro ? (
          <section>
            <p className="text-lg font-medium text-white mb-6">{doc.intro}</p>
          </section>
        ) : null}

        {doc.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-bold text-white mb-4">{section.title}</h2>
            {section.intro ? <p className="mb-2">{section.intro}</p> : null}
            {section.paragraphs?.map((p) => (
              <p key={p.slice(0, 48)} className="mb-4 last:mb-0">
                {p}
              </p>
            ))}
            {section.bullets ? (
              <ul className="list-disc pl-6 space-y-2 marker:text-[#00E676]">
                {section.bullets.map((b) => (
                  <li key={(b.label ?? '') + b.text.slice(0, 32)}>
                    {b.label ? (
                      <>
                        <strong>{b.label}:</strong> {b.text}
                      </>
                    ) : (
                      b.text
                    )}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <section>
          <h2 className="text-2xl font-bold text-white mb-4">{doc.contactTitle}</h2>
          <p>
            {doc.contactText}{' '}
            <a href="mailto:info@parkspotly.gr" className="text-[#00E676] hover:underline">
              info@parkspotly.gr
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
