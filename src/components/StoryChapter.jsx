function ChapterArtwork({ chapterId }) {
  const common = (
    <>
      <path className="art-route art-route-back" d="M15 87 C47 82 40 29 76 39 S108 98 151 48" />
      <circle className="art-node art-node-a" cx="76" cy="39" r="4" />
      <circle className="art-node art-node-b" cx="151" cy="48" r="4" />
    </>
  );

  const illustrations = {
    'core-proposition': (
      <>
        <path className="art-route" d="M30 73 C55 73 51 44 77 44 M77 44 C99 44 103 27 127 27 M77 44 C98 44 105 62 131 62 M77 44 C99 48 104 88 127 88" />
        <circle className="art-hub" cx="77" cy="44" r="10" />
        <rect className="art-building" x="18" y="61" width="29" height="31" rx="3" />
        <path className="art-window" d="M24 69h5v5h-5zm11 0h5v5h-5zm-11 10h5v5h-5zm11 0h5v5h-5z" />
        <rect className="art-building art-building-soft" x="119" y="14" width="24" height="26" rx="3" />
        <rect className="art-building art-building-soft" x="124" y="49" width="24" height="26" rx="3" />
        <path className="art-window" d="M125 21h4v5h-4zm9 0h4v5h-4zm-9 35h4v5h-4zm9 0h4v5h-4z" />
        <circle className="art-dot" cx="128" cy="90" r="8" />
        <path className="art-mark" d="M124 90h8m-4-4v8" />
      </>
    ),
    'market-shift': (
      <>
        <path className="art-gridline" d="M14 92h145M35 91V67m34 24V49m34 42V33m34 58V17" />
        <rect className="art-building art-building-soft" x="23" y="55" width="22" height="37" rx="3" />
        <rect className="art-building" x="57" y="39" width="24" height="53" rx="3" />
        <rect className="art-building art-building-soft" x="92" y="23" width="26" height="69" rx="3" />
        <rect className="art-building" x="128" y="9" width="23" height="83" rx="3" />
        <path className="art-window" d="M29 62h4v5h-4zm8 0h4v5h-4zm27-14h4v5h-4zm9 0h4v5h-4zm-9 11h4v5h-4zm9 0h4v5h-4zm-9 11h4v5h-4zm9 0h4v5h-4zM99 30h4v5h-4zm10 0h4v5h-4zm-10 12h4v5h-4zm10 0h4v5h-4z" />
        <path className="art-route" d="M20 43 C43 21 57 72 81 53 S115 16 149 37" />
        <circle className="art-dot" cx="21" cy="43" r="4" />
        <circle className="art-dot" cx="149" cy="37" r="4" />
      </>
    ),
    'strategic-choices': (
      <>
        <path className="art-route" d="M80 28v17M80 46H35v16m45-16h45v16M35 78h90" />
        <rect className="art-store" x="60" y="13" width="40" height="31" rx="4" />
        <path className="art-store-mark" d="M67 22h26v4H67zm0 9h7v8h-7zm12 0h7v8h-7zm12 0h3v8h-3z" />
        <rect className="art-nodebox" x="19" y="61" width="32" height="28" rx="4" />
        <path className="art-box-mark" d="M19 70h32m-16-9v28m-16-19 16 9 16-9" />
        <rect className="art-nodebox art-nodebox-alt" x="109" y="61" width="32" height="28" rx="4" />
        <path className="art-route art-route-fine" d="M109 72h32m-16-11v28m-16-19 16 9 16-9" />
        <circle className="art-dot" cx="80" cy="46" r="4" />
      </>
    ),
    'operating-economics': (
      <>
        <path className="art-gridline" d="M19 87h125M27 27v60m38-60v60m38-60v60m38-60v60" />
        <rect className="art-bar art-bar-short" x="34" y="66" width="20" height="21" rx="3" />
        <rect className="art-bar art-bar-tall" x="57" y="39" width="20" height="48" rx="3" />
        <rect className="art-bar art-bar-mid" x="92" y="48" width="20" height="39" rx="3" />
        <rect className="art-bar art-bar-tall" x="115" y="20" width="20" height="67" rx="3" />
        <path className="art-route" d="M34 59 66 34 101 42 125 14" />
        <circle className="art-dot" cx="125" cy="14" r="4" />
      </>
    ),
    'business-outcome': (
      <>
        <path className="art-gridline" d="M13 91h139M26 89V68m25 21V53m26 36V43m27 46V61m27 28V34" />
        <rect className="art-building art-building-soft" x="18" y="63" width="17" height="27" rx="2" />
        <rect className="art-building" x="45" y="48" width="18" height="42" rx="2" />
        <rect className="art-building art-building-soft" x="72" y="38" width="18" height="52" rx="2" />
        <rect className="art-building" x="99" y="56" width="18" height="34" rx="2" />
        <rect className="art-building art-building-soft" x="126" y="29" width="18" height="61" rx="2" />
        <path className="art-window" d="M23 69h3v4h-3zm7 0h3v4h-3zm20-14h3v4h-3zm7 0h3v4h-3zm-7 9h3v4h-3zm34-20h3v4h-3zm7 0h3v4h-3zm-7 9h3v4h-3zm35 14h3v4h-3zm34-32h3v4h-3zm7 0h3v4h-3z" />
        <path className="art-route art-route-fade" d="M19 42 C49 34 53 77 81 62 S116 40 149 52" />
        <circle className="art-dot art-dot-muted" cx="149" cy="52" r="4" />
      </>
    ),
  };

  return (
    <svg className="chapter-art-svg" viewBox="0 0 168 108" fill="none" aria-hidden="true" focusable="false">
      <path className="art-ground" d="M10 94H158" />
      {illustrations[chapterId] || common}
    </svg>
  );
}

function updateCardTilt(event) {
  if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  card.style.setProperty('--card-tilt-x', `${(0.5 - y) * 3.2}deg`);
  card.style.setProperty('--card-tilt-y', `${(x - 0.5) * 4.2}deg`);
  card.style.setProperty('--card-light-x', `${x * 100}%`);
  card.style.setProperty('--card-light-y', `${y * 100}%`);
}

function resetCardTilt(event) {
  const card = event.currentTarget;
  card.style.setProperty('--card-tilt-x', '0deg');
  card.style.setProperty('--card-tilt-y', '0deg');
  card.style.setProperty('--card-light-x', '50%');
  card.style.setProperty('--card-light-y', '50%');
}

function highlightEvidence(text) {
  const pattern = /(5,000|20–45 minutes|10-minute|US\$200 million|US\$240 million|25\.8%|US\$2 billion|75%|US\$665 million|June 2021|January 2022|April 2023|FY22|FY23|~₹230|>₹176 crore|₹11\.4 crore|over 300|January 2025|June 2022|Dunzo Daily|Reliance Retail)/g;
  return text.split(pattern).map((part, index) => (
    index % 2 === 1 ? <strong className="fact-emphasis" key={`${part}-${index}`}>{part}</strong> : part
  ));
}

function EconomicsChart({ economics }) {
  const metrics = [
    { key: 'revenue', label: 'Operating Revenue' },
    { key: 'expenses', label: 'Total Expenses' },
    { key: 'loss', label: 'Accounting Loss' },
  ];
  const chart = { top: 50, bottom: 318, left: 90, right: 820, max: 2500 };
  const chartHeight = chart.bottom - chart.top;
  const yForValue = (value) => chart.bottom - (value / chart.max) * chartHeight;
  const formatTick = (value) => value.toLocaleString('en-IN');
  const formatCr = (value) => `₹${value.toLocaleString('en-IN', { maximumFractionDigits: 1 })}`;

  return (
    <section className="economics-panel" aria-labelledby="economics-title">
      <div className="economics-heading">
        <div>
          <p className="micro-label">REPORTED FINANCIALS</p>
          <h4 id="economics-title">Annual performance · FY22 vs FY23</h4>
        </div>
        <div className="chart-legend" aria-label="Fiscal year legend">
          <span><i className="legend-swatch legend-fy22" />FY22</span>
          <span><i className="legend-swatch legend-fy23" />FY23</span>
        </div>
      </div>

      <div className="grouped-chart-scroll" role="img" aria-label="Grouped annual financial comparison in crore rupees: operating revenue FY22 54.3 and FY23 226.6; total expenses FY22 531.7 and FY23 2,054.4; accounting loss FY22 464 and FY23 1,801.8. All categories share a zero to 2,500 crore axis.">
        <svg className="grouped-chart" viewBox="0 0 900 390" aria-hidden="true" focusable="false">
          <text className="chart-axis-title" x="26" y="184" transform="rotate(-90 26 184)">₹ crore</text>
          {[0, 500, 1000, 1500, 2000, 2500].map((tick) => {
            const y = yForValue(tick);
            return (
              <g className="chart-tick" key={tick}>
                <text x="76" y={y + 4} textAnchor="end">{formatTick(tick)}</text>
                <line x1={chart.left} x2={chart.right} y1={y} y2={y} />
              </g>
            );
          })}
          {metrics.map((item, metricIndex) => {
            const center = 205 + metricIndex * 245;
            const metricData = economics.metrics[item.key];
            return (
              <g className="chart-category" key={item.key}>
                {metricData.values.map((value, yearIndex) => {
                  const x = center + (yearIndex === 0 ? -43 : 15);
                  const y = yForValue(value);
                  const height = chart.bottom - y;
                  const textX = x + 17;
                  return (
                    <g className={`chart-bar-group chart-bar-group-${yearIndex + 1}`} key={economics.periods[yearIndex]}>
                      <rect className={`grouped-bar grouped-bar-${yearIndex + 1}`} x={x} y={y} width="34" height={height} rx="8" />
                      <text className="chart-value" x={textX} y={Math.max(chart.top - 4, y - 9)} textAnchor="middle">{formatCr(value)}</text>
                    </g>
                  );
                })}
                <text className="chart-category-label" x={center} y="350" textAnchor="middle">{item.label}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="chart-caption">Fiscal years ended 31 March. All bars use one zero-based ₹-crore scale. Reported annual accounting loss is not EBITDA loss.</p>

      <div className="unit-economics">
        <div className="unit-stat">
          <span className="unit-stat-heading">H1 2022 · DUNZO DAILY</span>
          <span className="unit-stat-value">{economics.perOrder.value}</span>
          <span className="unit-stat-label">{economics.perOrder.label}</span>
          <span className="unit-stat-period">{economics.perOrder.period}</span>
        </div>
        <div className="unit-stat-note">
          <span>{economics.perOrder.note}</span>
          <span className="unit-stat-secondary"><span className="unit-stat-heading">JUNE 2022 · DUNZO OVERALL</span><strong>{economics.ebitda.value}</strong> {economics.ebitda.label} · {economics.ebitda.period}</span>
        </div>
      </div>
    </section>
  );
}

export default function StoryChapter({
  chapter,
  content,
  mode,
  isExpanded,
  onToggle,
  onClose,
  onOpenSources,
}) {
  const isAlternative = mode === 'revival';
  const panelId = `chapter-details-${chapter.id}`;
  const headingId = `heading-${chapter.id}`;

  return (
    <section
      id={`chapter-${chapter.id}`}
      className={`story-chapter story-chapter-${chapter.id}${isExpanded ? ' is-expanded' : ''}`}
      data-chapter={chapter.id}
      aria-labelledby={headingId}
    >
      <div className="chapter-layout">
        <article className={`chapter-card${isExpanded ? ' is-open' : ''}`} onPointerMove={updateCardTilt} onPointerLeave={resetCardTilt}>
          <button
            className="chapter-preview"
            type="button"
            aria-label={`${isExpanded ? 'Close' : 'Open'} chapter ${chapter.number}: ${chapter.title}`}
            aria-expanded={isExpanded}
            aria-controls={panelId}
            onClick={isExpanded ? onClose : onToggle}
          >
            <span className="chapter-preview-index">
              <span className="chapter-number">{chapter.number}</span>
              <span className="chapter-index-label">CASE<br />CHAPTER</span>
            </span>
            <span className={`chapter-art chapter-art-${chapter.id}`}>
              <ChapterArtwork chapterId={chapter.id} />
              <span className="chapter-art-index">{chapter.number} / 05</span>
              <span className="chapter-art-orbit" />
            </span>
            <span className="chapter-preview-copy">
              <span className="chapter-preview-meta">
                <span>{isAlternative ? 'COUNTERFACTUAL' : chapter.period}</span>
                <span className="preview-meta-dot" aria-hidden="true" />
                <span>{isAlternative ? 'PROPOSAL PENDING' : 'DOCUMENTED JOURNEY'}</span>
              </span>
              <span className="chapter-preview-title" id={headingId}>{chapter.title}</span>
              <span className="chapter-preview-headline">{content.headline}</span>
            </span>
            <span className="chapter-open-control">
              <span className="chapter-open-status">{isExpanded ? 'CLOSE' : 'OPEN CHAPTER'}</span>
              <span className="chapter-open-icon" aria-hidden="true">{isExpanded ? '−' : '+'}</span>
            </span>
          </button>

          <div
            id={panelId}
            className={`chapter-details${isExpanded ? ' is-open' : ''}`}
            aria-hidden={!isExpanded}
            inert={!isExpanded}
          >
            <div className="chapter-details-inner">
              <div className="chapter-details-header">
                <div>
                  <p className={isAlternative ? 'chapter-eyebrow is-counterfactual' : 'chapter-eyebrow'}>{content.eyebrow}</p>
                  <h2>{content.headline}</h2>
                </div>
                <span className="chapter-details-mark" aria-hidden="true">{chapter.number}<i>/05</i></span>
              </div>

              <p className="chapter-narrative">{content.narrative}</p>
              {content.editorialNote && <p className="chapter-editorial-note"><strong>{content.editorialNoteTitle}</strong><span>{content.editorialNote}</span></p>}

              {content.facts.length > 0 && (
                <div className="fact-block">
                  <ul>
                    {content.facts.map((fact, index) => (
                      <li key={`${chapter.id}-fact-${index}`}>
                        <span className="fact-label">{fact.label}</span>
                        <span className="fact-copy">{highlightEvidence(fact.text)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {content.economics && (
                <EconomicsChart
                  economics={content.economics}
                />
              )}

              <div className="chapter-scene-cue">
                <span className="micro-label">CITY CUE · {chapter.number}</span>
                <p>{content.visualCue}</p>
                <span className="cue-line" aria-hidden="true" />
              </div>

              {!isAlternative && (
                <div className="analysis-block">
                  <p className="micro-label">ANALYSIS · NOT A REPORTED FACT</p>
                  <h3 className="analysis-heading">{content.analysisHeading}</h3>
                  <p>{content.analysis}</p>
                </div>
              )}

              {isAlternative && (
                <div className="strategy-prompt">
                  <span className="prompt-mark" aria-hidden="true">+</span>
                  <div>
                    <p className="strategy-prompt-title">{content.promptTitle}</p>
                    <p className="micro-label">TEAM INPUT NEEDED · COUNTERFACTUAL</p>
                    <p>{content.prompt}</p>
                  </div>
                </div>
              )}

              <div className="chapter-footer">
                <p className="takeaway"><span>TAKEAWAY</span>{content.takeaway}</p>
                <div className="chapter-footer-actions">
                  {content.sources.length > 0 ? (
                    <button className="evidence-button" type="button" onClick={() => onOpenSources(content.sources, chapter.title)}>
                      <span className="evidence-icon" aria-hidden="true">↗</span>
                      Sources & evidence <span className="source-count">{String(content.sources.length).padStart(2, '0')}</span>
                    </button>
                  ) : (
                    <span className="evidence-pending">Strategy content pending</span>
                  )}
                  <button className="chapter-close-button" type="button" onClick={onClose}>
                    <span aria-hidden="true">×</span> Close chapter
                  </button>
                </div>
              </div>
            </div>
          </div>
        </article>

        <aside className="scene-note" aria-label="Chapter visual direction">
          <span className="scene-note-index">{chapter.number} / 05 · SCENE CUE</span>
          <p>{content.visualCue}</p>
          <span className="scene-note-line" aria-hidden="true" />
          <span className="scene-note-footer">{isAlternative ? 'ILLUSTRATIVE SCENARIO' : 'BENGALURU · ILLUSTRATIVE'}</span>
        </aside>
      </div>
    </section>
  );
}
