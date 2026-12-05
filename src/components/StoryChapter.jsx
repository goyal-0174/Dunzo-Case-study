function EconomicsChart({ economics, selectedMetric, onMetricChange }) {
  const metric = economics.metrics[selectedMetric] || economics.metrics.loss;
  const maxValue = Math.max(...metric.values);
  const metricLabels = { revenue: 'Revenue', expenses: 'Expenses', loss: 'Accounting loss' };

  return (
    <section className="economics-panel" aria-labelledby="economics-title">
      <div className="economics-heading">
        <div>
          <p className="micro-label">REPORTED FINANCIALS</p>
          <h4 id="economics-title">Two fiscal years, one measure</h4>
        </div>
        <span className="unit-label">INR CRORE</span>
      </div>

      <div className="metric-switch" role="group" aria-label="Choose a financial metric">
        {Object.entries(economics.metrics).map(([key, item]) => (
          <button
            key={key}
            type="button"
            className={selectedMetric === key ? 'metric-button is-selected' : 'metric-button'}
            aria-pressed={selectedMetric === key}
            onClick={() => onMetricChange(key)}
          >
            {metricLabels[key] || item.label}
          </button>
        ))}
      </div>

      <div className="chart-rows" role="img" aria-label={`${metric.label}: ${economics.periods[0]} ${metric.display[0]}, ${economics.periods[1]} ${metric.display[1]}`}>
        {metric.values.map((value, index) => (
          <div className="chart-row" key={economics.periods[index]}>
            <div className="chart-row-label">
              <span>{economics.periods[index]}</span>
              <strong>{metric.display[index]}</strong>
            </div>
            <div className="chart-track" aria-hidden="true">
              <span className={`chart-fill chart-fill-${index + 1}`} style={{ width: `${Math.max(4, (value / maxValue) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>

      <p className="chart-caption">{metric.label}. Fiscal years ended 31 March. Reported accounting loss is not EBITDA loss.</p>

      <div className="unit-economics">
        <div className="unit-stat">
          <span className="unit-stat-value">{economics.perOrder.value}</span>
          <span className="unit-stat-label">{economics.perOrder.label}</span>
          <span className="unit-stat-period">{economics.perOrder.period}</span>
        </div>
        <div className="unit-stat-note">
          <span>{economics.perOrder.note}</span>
          <span className="unit-stat-secondary"><strong>{economics.ebitda.value}</strong> {economics.ebitda.label} · {economics.ebitda.period}</span>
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
  selectedMetric,
  onMetricChange,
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
        <article className={`chapter-card${isExpanded ? ' is-open' : ''}`}>
          <button
            className="chapter-preview"
            type="button"
            aria-expanded={isExpanded}
            aria-controls={panelId}
            onClick={isExpanded ? onClose : onToggle}
          >
            <span className="chapter-preview-index">
              <span className="chapter-number">{chapter.number}</span>
              <span className="chapter-index-label">CASE<br />CHAPTER</span>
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
              {content.editorialNote && <p className="chapter-editorial-note"><strong>DATE NOTE</strong><span>{content.editorialNote}</span></p>}

              {content.facts.length > 0 && (
                <div className="fact-block">
                  <p className="micro-label">KEY FACTS</p>
                  <ul>
                    {content.facts.map((fact, index) => <li key={`${chapter.id}-fact-${index}`}>{fact}</li>)}
                  </ul>
                </div>
              )}

              {content.economics && (
                <EconomicsChart
                  economics={content.economics}
                  selectedMetric={selectedMetric}
                  onMetricChange={onMetricChange}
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
                  <p>{content.analysis}</p>
                </div>
              )}

              {isAlternative && (
                <div className="strategy-prompt">
                  <span className="prompt-mark" aria-hidden="true">+</span>
                  <div>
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
