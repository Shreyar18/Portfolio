import s from "./Mocks.module.css";

// Illustrations for case studies that don't have screens on the site yet.
// They animate when their card ([data-card]) is hovered.

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" /></svg>
);

export function OnboardingMock() {
  return (
    <div className={s.phone} aria-hidden="true">
      <span className={s.notch} />
      <div className={s.progress}><i /><i /><i /><i /></div>
      <span className={s.label}>Step 2 of 4</span>
      <p className={s.q}>Verify your PAN</p>
      <div className={s.field}>ABCDE<b className={s.caret} /></div>
      <ul className={s.steps}>
        <li className={s.done}><i><Check /></i>Mobile &amp; email</li>
        <li className={s.doing}><i><Check /></i>PAN details</li>
        <li><i><Check /></i>Bank &amp; signature</li>
      </ul>
      <div className={s.cta}>Continue</div>
    </div>
  );
}

const BARS: [number, boolean][] = [[46, false], [28, true], [70, false], [52, true], [38, false], [84, true], [60, false], [34, false]];

export function InsightsMock() {
  return (
    <div className={s.insights} aria-hidden="true">
      <div className={s.head}>
        <strong>Your month in trades</strong>
      </div>
      <div className={s.chart}>
        {BARS.map(([h, loss], i) => (
          <i key={i} className={loss ? s.loss : undefined} style={{ "--h": `${h}%` } as React.CSSProperties} />
        ))}
      </div>
      <div className={s.tip}>
        <span className={s.bulb}>
          <svg viewBox="0 0 16 16"><path d="M8 2a4 4 0 0 0-2.4 7.2c.4.3.6.8.6 1.3V11h3.6v-.5c0-.5.2-1 .6-1.3A4 4 0 0 0 8 2ZM6.4 13.5h3.2" /></svg>
        </span>
        <strong>You lose most when you average down</strong>
      </div>
    </div>
  );
}
