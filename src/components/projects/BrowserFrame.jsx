/** Fake browser window (three dots + address bar) used around screenshots. */
export default function BrowserFrame({ title, theme = 'dark', children }) {
  return (
    <div className={`stage-browser stage-browser--${theme}`}>
      <div className="stage-browser__bar" aria-hidden="true">
        <span className="stage-browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="stage-browser__addr">{title}</span>
        <span className="stage-browser__spacer" />
      </div>
      <div className="stage-browser__body">{children}</div>
    </div>
  );
}
