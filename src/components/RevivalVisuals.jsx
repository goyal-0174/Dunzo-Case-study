const phases = [
  ['ANCHOR', 'Bengaluru first', 'Increase order density'],
  ['SATURATE', 'Deepen penetration', 'Reduce cost per order'],
  ['REPLICATE', 'Expand profitable clusters', 'Improve capital efficiency'],
];

const portfolio = [
  ['MARGIN BUILDERS', 'PROFIT ENGINES'],
  ['PORTFOLIO DRAGS', 'TRAFFIC DRIVERS'],
];

function Heading({ index, children, note }) {
  return <div className="rv-heading"><span>{index}</span><div><h3>{children}</h3>{note && <p>{note}</p>}</div></div>;
}

function CoreProposition() {
  return <div className="rv-visuals">
    <section className="rv-section">
      <Heading index="01" note="Concentrate demand and investment within a defined cluster.">Cluster domination: why density beats geographic expansion</Heading>
      <div className="rv-models">
        <article className="rv-model rv-model-muted"><span className="rv-label">AGGRESSIVE EXPANSION</span><h4>Spread before density</h4><p>Fragmented demand</p><p>Duplicated infrastructure</p><p>Scattered marketing</p></article>
        <span className="rv-shift" aria-hidden="true">→</span>
        <article className="rv-model rv-model-featured"><span className="rv-label">CLUSTER DOMINATION</span><h4>Build depth, then repeat</h4><p>Dense demand</p><p>Shared infrastructure</p><p>Local brand strength</p></article>
      </div>
      <div className="rv-phase-flow">{phases.map(([name, action, outcome], i) => <article className="rv-phase" key={name}><span>0{i + 1} / {name}</span><h4>{action}</h4><p>{outcome}</p></article>)}</div>
      <p className="rv-callout">Prioritize high-demand urban clusters and expand only after validating store-level profitability.</p>
    </section>
    <section className="rv-section">
      <Heading index="02" note="Proposed supply flow; Reliance procurement is not a secured partnership.">Integrated fulfilment architecture: centralize supply, distribute locally</Heading>
      <div className="rv-architecture">
        <article><span>PROPOSED PROCUREMENT ARRANGEMENT</span><h4>Reliance procurement network</h4><p>Bulk purchasing · Supplier leverage</p></article><i aria-hidden="true">↓</i>
        <article><span>CENTRAL INVENTORY CONTROL</span><h4>Central distribution hub</h4><p>Consolidated inventory · Replenishment</p></article><i aria-hidden="true">↓</i>
        <div className="rv-clusters">{['A', 'B', 'C'].map((c) => <article key={c}><h4>Cluster {c}</h4><p>Last-mile delivery</p></article>)}</div>
      </div>
    </section>
  </div>;
}

function MarketShift() {
  return <section className="rv-section"><Heading index="02" note="Historical context from the documented journey; the proposal is a response to test.">A shift to quick commerce raised the operating bar</Heading>
    <div className="rv-market-flow"><article><span>EARLIER PROPOSITION</span><h4>Flexible neighbourhood errands</h4><p>Shopping · pickups · services</p></article><b aria-hidden="true">→</b><article><span>NEWER EMPHASIS</span><h4>Quick-commerce groceries</h4><p>Owned inventory · Dark-store fulfilment</p></article></div>
    <div className="rv-market-factors"><article><span>COMPETITION</span><p>10-minute promises from competitors raised the speed bar.</p></article><article><span>CAPITAL</span><p>Funding conditions tightened unevenly; later rounds remained selective.</p></article><article><span>REVIVAL RESPONSE TO TEST</span><p>Win through concentrated demand and disciplined fulfilment economics.</p></article></div>
  </section>;
}

function StrategicChoices() {
  const levers = [
    ['01', 'Intelligent inventory', 'Match assortment and replenishment to observed local demand.'],
    ['02', 'Last-mile productivity', 'Improve how delivery capacity is used across orders.'],
    ['03', 'Supply chain integration', 'Coordinate procurement, replenishment and cluster needs.'],
    ['04', 'Dark-store optimization', 'Align store footprint and operating costs with validated demand.'],
  ];
  return <div className="rv-visuals"><section className="rv-section"><Heading index="03">Four transformation levers connect operating choices</Heading><div className="rv-levers">{levers.map(([n, title, text]) => <article key={n}><span>{n}</span><h4>{title}</h4><p>{text}</p></article>)}</div></section>
    <section className="rv-section"><Heading index="04" note="Select actions based on the role each portfolio segment plays.">Product portfolio matrix: balance margin with purchase frequency</Heading><div className="rv-matrix-wrap"><span className="rv-y-axis">GROSS MARGIN</span><div className="rv-matrix">{portfolio.map((row, ri) => row.map((label, ci) => <article key={label} className={(ri === 0 ? 'rv-high' : 'rv-low') + (ci === 1 ? ' rv-frequent' : '')}><span>{label}</span></article>))}</div><span className="rv-x-axis">PURCHASE FREQUENCY <i>LOW → HIGH</i></span></div><div className="rv-actions"><span>DRIVE DEMAND</span><span>MAXIMIZE MARGINS</span><span>ELIMINATE INEFFICIENT SKUs</span></div></section></div>;
}

function Economics() {
  const steps = [
    ['Base line loss', -34.6], ['Basket Margin', 21.6], ['Service Fees', 10], ['Delivery Saving', 15], ['Lower Discounts', 17], ['Other Savings', 6], ['Final Revival Target', 35],
  ];
  const min = -40; const max = 40; const y = (v) => 17.5 + ((max - v) / (max - min)) * 160;
  let current = 0;
  const bars = steps.map(([label, value], i) => {
    const start = i === 0 ? 0 : i === steps.length - 1 ? 0 : current;
    const end = i === 0 ? value : i === steps.length - 1 ? value : current + value;
    if (i < steps.length - 1) current = end;
    return { label, value, start, end };
  });
  const scenarios = [[300, '-₹0.85L'], [400, '+₹0.20L'], [500, '+₹1.25L'], [600, '+₹2.30L']];
  return <div className="rv-visuals">
    <section className="rv-section">
      <Heading index="05" note="Illustrative scenario, not audited historical Dunzo performance. The final target is the resulting value.">Contribution improvement bridge: from −34.6 to +35</Heading>
      <div className="rv-waterfall"><div className="rv-chart-axis"><span>+40</span><span>+20</span><span>0</span><span>−20</span><span>−40</span></div><div className="rv-bars">{bars.map((bar) => {
        const top = Math.min(y(bar.start), y(bar.end));
        const height = Math.max(4, Math.abs(y(bar.start) - y(bar.end)));
        const kind = bar.value < 0 ? 'is-loss' : bar.label.startsWith('Final') ? 'is-target' : '';
        return <div className="rv-bar-item" key={bar.label}><span className="rv-bar-value">{bar.value > 0 ? '+' : ''}{bar.value}</span><div className={`rv-bar ${kind}`} style={{ top, height }} /><span className="rv-bar-label">{bar.label}</span></div>;
      })}</div><div className="rv-zero-line" /></div>
      <p className="rv-chart-caption">Illustrative contribution units per order · incremental bridge sums to +35</p>
    </section>
    <section className="rv-section">
      <Heading index="06" note="₹35 contribution/order × 30 operating days; illustrative store-level scenario.">Store-level break-even: 381 orders per day</Heading>
      <div className="rv-break-even"><strong>381 <small>orders/day</small></strong><div className="rv-scenario-bars">{scenarios.map(([orders, amount]) => {
        const profit = parseFloat(amount.replace(/[+₹L]/g, ''));
        return <div key={orders} className="rv-scenario"><span>{orders}</span><div className="rv-profit-bar"><i className={profit < 0 ? 'is-loss' : 'is-profit'} style={{ width: `${Math.max(25, Math.abs(profit) / 2.3 * 100)}%` }} /></div><b className={profit < 0 ? 'is-loss' : 'is-profit'}>{amount}</b></div>;
      })}</div></div>
      <p className="rv-caveat">Store-level break-even does not imply company-wide profitability.</p>
    </section>
  </div>;
}

function BusinessOutcome() {
  const road = [['Reset', 'Select clusters', 'Audit stores', 'Cost baseline', 'Demand readiness'], ['Optimize', 'Deepen reach', 'Integrate supply', 'Reprice orders', 'Cost efficiency'], ['Validate', 'Validate demand', 'Optimize costs', 'Positive CM', 'Order profitability'], ['Scale', 'Replicate clusters', 'Standardize', 'Reinvest profits', 'Cluster profitability']];
  const risks = ['Price wars', 'Density', 'Dependency', 'Wastage', 'Liquidity'];
  const riskRows = [
    { label: 'Inherent risk', colors: ['coral', 'orange', 'coral', 'orange', 'orange'] },
    { label: 'Residual risk', colors: ['mint', 'mint', 'mint', 'green', 'mint'] },
  ];
  const kpis = [['500+', 'Orders / store / day'], ['₹450', 'Basket value'], ['≤₹40', 'Delivery cost'], ['+₹35', 'Contribution margin / order'], ['18M+', 'Cash runway*']];
  return <div className="rv-visuals"><section className="rv-section"><Heading index="07" note="Each phase advances only after its milestone is evidenced.">Four-phase implementation roadmap</Heading><div className="rv-roadmap">{road.map(([phase, strategy, ops, finance, milestone], i) => <article key={phase}><span className="rv-road-step">0{i + 1}</span><h4>{phase}</h4><p><b>STRATEGY</b>{strategy}</p><p><b>OPERATIONS</b>{ops}</p><p><b>FINANCE</b>{finance}</p><strong>{milestone}</strong></article>)}</div></section>
  <section className="rv-section"><Heading index="08" note="Color bands follow the supplied inherent and residual risk heatmap.">Inherent and residual risk exposure by category</Heading><div className="rv-heatmap" role="table" aria-label="Inherent and residual risk exposure by category"><div className="rv-risk-heads" role="row"><span aria-hidden="true" />{risks.map((risk) => <span key={risk} role="columnheader">{risk}</span>)}</div>{riskRows.map(({ label, colors }) => <div className="rv-risk-row" key={label} role="row"><strong role="rowheader">{label}</strong>{risks.map((risk, index) => <span className={`rv-risk-cell rv-risk-cell--${colors[index]}`} key={risk} role="cell" aria-label={`${risk}: ${label.toLowerCase()}`} title={`${risk} · ${label}`}></span>)}</div>)}</div><div className="rv-legend"><span className="rv-legend__inherent" aria-hidden="true" /><p>Inherent risk</p><span className="rv-legend__residual" aria-hidden="true" /><p>Residual risk</p></div></section>
  <section className="rv-section"><Heading index="09" note="Proposed targets, not achieved results.">Key revival targets define what success must look like</Heading><div className="rv-kpis">{kpis.map(([value, label]) => <article key={label}><strong>{value}</strong><span>{label}</span></article>)}</div><p className="rv-caveat">*Unit and period for the 18M+ cash runway target require confirmation.</p></section></div>;
}

export default function RevivalVisuals({ chapterId }) {
  if (chapterId === 'core-proposition') return <CoreProposition />;
  if (chapterId === 'market-shift') return <MarketShift />;
  if (chapterId === 'strategic-choices') return <StrategicChoices />;
  if (chapterId === 'operating-economics') return <Economics />;
  if (chapterId === 'business-outcome') return <BusinessOutcome />;
  return null;
}
