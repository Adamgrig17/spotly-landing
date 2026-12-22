/**
 * Runs before paint when scripts are allowed; skipped entirely if they are not.
 * `?lang=en` or `?lang=el` (email links) wins over the saved choice.
 */
export function LegalLangBootScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){try{document.documentElement.classList.add('js-legal');var q=/[?&]lang=(el|en)(&|$)/.exec(location.search);if(q)localStorage.setItem('spotly-lang',q[1]);var l=localStorage.getItem('spotly-lang');document.documentElement.setAttribute('data-legal-lang',l==='en'?'en':'el');}catch(e){document.documentElement.classList.add('js-legal');document.documentElement.setAttribute('data-legal-lang','el');}})();`,
      }}
    />
  );
}
