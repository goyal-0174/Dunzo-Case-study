function EconomicsChart({ economics, selectedMetric, onMetricChange }) {
  const metric = economics.metrics[selectedMetric] || economics.metrics.loss;
  const maxValue = Math.max(...metric.values);
  const metricLabels = { revenue: 'Revenue', expenses: 'Expenses', loss: 'Accounting loss' };

  return (
    <section className="economics-panel" aria-labelledby="economics-title">
      <div className="economics-heading">
        <div>
          <p className="micro-label">REPORTED FINANCIALS</p>
          <h4 id="economics-title">One metric at a time</h4>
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
  onOpenSources,
  selectedMetric,
  onMetricChange,
}) {
  const isAlternative = mode === 'revival';

  return (
    <section
      id={`chapter-${chapter.id}`}
      className={`story-chapter story-chapter-${chapter.id}`}
      data-chapter={chapter.id}
      aria-labelledby={`heading-${chapter.id}`}
    >
      <div className="chapter-layout">
        <article className="chapter-card">
          <div className="chapter-kicker-row">
            <span className="chapter-number">{chapter.number}</span>
            <p className="chapter-kicker">CHAPTER {chapter.number} <span aria-hidden="true">/</span> {isAlternative ? 'SCENARIO' : chapter.period}</p>
          </div>
          <p className={isAlternative ? 'chapter-eyebrow is-counterfactual' : 'chapter-eyebrow'}>{content.eyebrow}</p>
          <h2 id={`heading-${chapter.id}`}>{chapter.title}</h2>
          <h3 className="chapter-headline">{content.headline}</h3>
          <p className="chapter-narrative">{content.narrative}</p>
          {content.editorialNote && <p className="chapter-editorial-note"><strong>DATE NOTE</strong>{content.editorialNote}</p>}

          {content.facts.length > 0 && (
            <div className="fact-block">
              <p className="micro-label">FACTS</p>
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

          {!isAlternative && (
            <div className="analysis-block">
              <p className="micro-label">ANALYSIS</p>
              <p>{content.analysis}</p>
            </div>
          )}

          {isAlternative && (
            <div className="strategy-prompt">
              <span className="prompt-mark" aria-hidden="true">+</span>
              <div>
                <p className="micro-label">CONTENT SLOT</p>
                <p>{content.prompt}</p>
              </div>
            </div>
          )}

          <div className="chapter-footer">
            <p className="takeaway"><span>TAKEAWAY</span>{content.takeaway}</p>
            {content.sources.length > 0 ? (
              <button className="evidence-button" type="button" onClick={() => onOpenSources(content.sources, chapter.title)}>
                <span className="evidence-icon" aria-hidden="true">↗</span>
                Evidence & sources <span className="source-count">{String(content.sources.length).padStart(2, '0')}</span>
              </button>
            ) : (
              <span className="evidence-pending">Strategy content pending</span>
            )}
          </div>
        </article>

        <aside className="scene-note" aria-label="Chapter visual direction">
          <span className="scene-note-index">{chapter.number} / 05</span>
          <p>{content.visualCue}</p>
          <span className="scene-note-line" aria-hidden="true" />
          <span className="scene-note-footer">{isAlternative ? 'ILLUSTRATIVE SCENARIO' : 'CITY ENVIRONMENT · ILLUSTRATIVE'}</span>
        </aside>
      </div>
    </section>
  );
}
