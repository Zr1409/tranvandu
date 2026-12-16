import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { faq } from '../data/home.js';

/** Big two-digit counter showing the number of the open question. */
function FlipNumber({ value }) {
  const digits = String(value).padStart(2, '0');
  return (
    <span className="FlipNumber-module__5RXYBa__number Faq-module__d4nG8a__number" aria-hidden="true" translate="no">
      <span className="FlipNumber-module__5RXYBa__frame" />
      <span className="FlipNumber-module__5RXYBa__digits">
        {[0, 1].map((place) => (
          <span key={place} className="FlipNumber-module__5RXYBa__place" data-place={place}>
            <span className="FlipNumber-module__5RXYBa__dots" data-dots="true" />
            <span className="FlipNumber-module__5RXYBa__glyph">{digits[place]}</span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** FAQ accordion: one answer open at a time (click again to close). */
export default function FaqSection() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  const [shown, setShown] = useState(1);

  const toggle = (index) => {
    if (open === index) {
      setOpen(-1);
      return;
    }
    setOpen(index);
    setShown(index + 1);
  };

  return (
    <section id="faq" className="Faq-module__d4nG8a__faq" data-surface="ink" aria-labelledby="faq-title">
      <h2 id="faq-title" className="Faq-module__d4nG8a__title">
        {t({ vi: 'Câu hỏi thường gặp', en: 'A few questions' })}
      </h2>
      <div className="Faq-module__d4nG8a__display">
        <FlipNumber value={shown} />
      </div>
      <ol className="Faq-module__d4nG8a__list" role="list">
        {faq.map((item, index) => {
          const isOpen = open === index;
          return (
            <li key={item.id} className="Faq-module__d4nG8a__row" data-open={isOpen ? 'true' : undefined}>
              <h3 className="Faq-module__d4nG8a__heading">
                <button
                  type="button"
                  id={`faq-q-${item.id}`}
                  className="Faq-module__d4nG8a__question"
                  data-question={index}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${item.id}`}
                  onClick={() => toggle(index)}
                >
                  <span className="Faq-module__d4nG8a__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="Faq-module__d4nG8a__text">{t(item.question)}</span>
                  <span className="Faq-module__d4nG8a__mark" aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-a-${item.id}`} className="Faq-module__d4nG8a__panel" role="region" aria-labelledby={`faq-q-${item.id}`}>
                <div className="Faq-module__d4nG8a__fold">
                  <div className="Faq-module__d4nG8a__answer">
                    {/* Answers are our own static text and may contain simple links. */}
                    {t(item.answer).map((html) => (
                      <p key={html} dangerouslySetInnerHTML={{ __html: html }} />
                    ))}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
