import { useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import useProcessFlow from '../hooks/useProcessFlow.js';
import { processLinks, processSteps } from '../data/home.js';
import { ArrowIcon } from '../components/ui/Icons.jsx';
import ProcessVisual from '../components/process/ProcessVisual.jsx';

function CheckMark() {
  return (
    <svg className="Process-module__KP7vuW__mark" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

/** "How I work": six steps on the left, a sticky panel on the right that follows the active step. */
export default function ProcessSection() {
  const { t, lang } = useLanguage();
  const ref = useRef(null);
  useProcessFlow(ref, [lang]);
  const total = processSteps.length;

  return (
    <section ref={ref} id="process" className="Process-module__KP7vuW__process" data-surface="paper" aria-labelledby="process-title">
      <div className="Process-module__KP7vuW__header">
        <h2 id="process-title" className="Process-module__KP7vuW__title">
          {t({ vi: 'Quy trình làm việc', en: 'Process' })}
        </h2>
        <p className="Process-module__KP7vuW__note">
          {t({
            vi: 'Cách mình làm một dự án, từ buổi trao đổi đầu tiên đến lúc bàn giao.',
            en: 'Six steps, from clarifying the brief to handing over the finished work.',
          })}
        </p>
      </div>

      <div className="Process-module__KP7vuW__flow">
        <div className="Process-module__KP7vuW__list" data-flow="list">
          <ol className="Process-module__KP7vuW__steps" role="list">
            {processSteps.map((step, index) => (
              <li key={step.name.en} className="Process-module__KP7vuW__step" data-flow="step">
                <span className="Process-module__KP7vuW__link" aria-hidden="true">
                  <span className="Process-module__KP7vuW__linkFill" data-flow="fill" />
                </span>
                <span className="Process-module__KP7vuW__node" data-flow="node" aria-hidden="true" />
                <p className="Process-module__KP7vuW__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="Process-module__KP7vuW__name">{t(step.name)}</h3>
                <div className="Process-module__KP7vuW__body">
                  <p className="Process-module__KP7vuW__text">{t(step.text)}</p>
                  <dl className="Process-module__KP7vuW__terms">
                    <div className="Process-module__KP7vuW__term">
                      <dt className="Process-module__KP7vuW__label">{t({ vi: 'Bạn chuẩn bị', en: 'You provide' })}</dt>
                      <dd className="Process-module__KP7vuW__value">{t(step.provide)}</dd>
                    </div>
                    <div className="Process-module__KP7vuW__term" data-kind="get">
                      <dt className="Process-module__KP7vuW__label">{t({ vi: 'Bạn nhận được', en: 'You receive' })}</dt>
                      <dd className="Process-module__KP7vuW__value">
                        <CheckMark />
                        <span>{t(step.receive)}</span>
                      </dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>

          <div className="Process-module__KP7vuW__more">
            <p className="Process-module__KP7vuW__moreLabel">
              {t({ vi: 'Kỹ năng được áp dụng trong các dự án:', en: 'Skills and tools used across projects:' })}
            </p>
            <ul className="Process-module__KP7vuW__moreLinks" role="list">
              {processLinks.map((label) => (
                <li key={t(label)}>
                  <a className="Process-module__KP7vuW__moreLink" href="#expertise">
                    <span>{t(label)}</span>
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="Process-module__KP7vuW__aside" aria-hidden="true">
          <div className="Process-module__KP7vuW__panel" data-surface="ink" data-flow="panel">
            <div className="Process-module__KP7vuW__stage">
              {['tl', 'tr', 'bl', 'br'].map((corner) => (
                <span key={corner} className="Process-module__KP7vuW__cross" data-corner={corner} />
              ))}
              <ProcessVisual labels={processSteps.map((step) => t(step.state))} />
            </div>
            <div className="Process-module__KP7vuW__foot">
              <div className="Process-module__KP7vuW__meter">
                <span className="Process-module__KP7vuW__track">
                  <span className="Process-module__KP7vuW__trackFill" data-flow="meter" />
                </span>
                {processSteps.map((step) => (
                  <span key={step.name.en} className="Process-module__KP7vuW__dot" data-flow="dot" />
                ))}
              </div>
              <div className="Process-module__KP7vuW__status">
                {processSteps.map((step, index) => (
                  <p key={step.name.en} className="Process-module__KP7vuW__state" data-flow="state">
                    <span className="Process-module__KP7vuW__count">
                      {t({ vi: `Bước ${index + 1}/${total}`, en: `Step ${index + 1} of ${total}` })}
                    </span>
                    <span className="Process-module__KP7vuW__current">{t(step.state)}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
