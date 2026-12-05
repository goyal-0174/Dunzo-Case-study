import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import StoryChapter from './components/StoryChapter';
import { ACTUAL_DUNZO_JOURNEY, ALTERNATIVE_REVIVAL, STRATEGIC_CHAPTERS } from './data/caseStudyContent';
import dunzoLogo from './assets/dunzo-logo.png';
import './App.css';

const SceneCanvas = lazy(() => import('./components/SceneCanvas'));

const STORY_MODES = [
  { id: 'actual', label: 'Actual Dunzo Journey' },
  { id: 'revival', label: 'Alternative Revival' },
];

function useReducedMotionPreference() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  return reducedMotion;
}

function useWebGLAvailability() {
  const [available] = useState(() => {
    if (typeof document === 'undefined') return false;
    try {
      const canvas = document.createElement('canvas');
      return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
    } catch {
      return false;
    }
  });

  return available;
}

function App() {
  const [mode, setMode] = useState('actual');
  const [activeChapter, setActiveChapter] = useState(STRATEGIC_CHAPTERS[0].id);
  const [expandedChapter, setExpandedChapter] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState('loss');
  const [evidence, setEvidence] = useState(null);
  const reducedMotion = useReducedMotionPreference();
  const webglAvailable = useWebGLAvailability();
  const sceneScrollProgressRef = useRef(0);
  const tabRefs = useRef({});
  const dockRef = useRef(null);
  const dialogRef = useRef(null);
  const closeDialogRef = useRef(null);

  const story = mode === 'actual' ? ACTUAL_DUNZO_JOURNEY : ALTERNATIVE_REVIVAL;
  const activeChapterIndex = Math.max(0, STRATEGIC_CHAPTERS.findIndex((chapter) => chapter.id === activeChapter));

  useEffect(() => {
    const sections = document.querySelectorAll('[data-chapter]');
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.dataset?.chapter) setActiveChapter(visible.target.dataset.chapter);
    }, {
      rootMargin: '-34% 0px -42% 0px',
      threshold: [0, 0.15, 0.35, 0.6, 0.85],
    });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frameId = 0;
    const updateProgress = () => {
      frameId = 0;
      const chapters = [...document.querySelectorAll('.story-chapter[data-chapter]')];
      if (!chapters.length) return;

      const scrollY = window.scrollY || window.pageYOffset;
      const firstTop = chapters[0].getBoundingClientRect().top + scrollY;
      const lastBottom = chapters[chapters.length - 1].getBoundingClientRect().bottom + scrollY;
      const scrollLine = scrollY + window.innerHeight * 0.52;
      const start = firstTop;
      const end = Math.max(start + 1, lastBottom - window.innerHeight * 0.62);
      sceneScrollProgressRef.current = Math.min(1, Math.max(0, (scrollLine - start) / (end - start)));
    };
    const scheduleUpdate = () => {
      if (frameId === 0) frameId = window.requestAnimationFrame(updateProgress);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    const chapterList = document.querySelector('.chapter-list');
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(scheduleUpdate);
    if (chapterList) resizeObserver?.observe(chapterList);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
      if (frameId !== 0) window.cancelAnimationFrame(frameId);
    };
  }, [mode]);

  useEffect(() => {
    if (!evidence) return undefined;
    const previousFocus = document.activeElement;
    closeDialogRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setEvidence(null);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll('button, a[href]')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [evidence]);

  const scrollToChapter = (chapterId) => {
    document.getElementById(`chapter-${chapterId}`)?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleModeKeyDown = (event, currentMode) => {
    const currentIndex = STORY_MODES.findIndex((item) => item.id === currentMode);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (currentIndex + 1) % STORY_MODES.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (currentIndex - 1 + STORY_MODES.length) % STORY_MODES.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = STORY_MODES.length - 1;
    else return;

    event.preventDefault();
    const nextMode = STORY_MODES[nextIndex].id;
    setMode(nextMode);
    setExpandedChapter(null);
    tabRefs.current[nextMode]?.focus();
  };

  const updateDockProximity = (event) => {
    if (event.pointerType === 'touch' || !dockRef.current) return;
    const pointerX = event.clientX;
    const pointerY = event.clientY;
    dockRef.current.querySelectorAll('.mode-tab').forEach((tab) => {
      const rect = tab.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(pointerX - centerX, pointerY - centerY);
      const influence = Math.max(0, 1 - distance / 150);
      tab.style.setProperty('--dock-scale', String(1 + influence * 0.055));
      tab.style.setProperty('--dock-lift', `${-influence * 3}px`);
    });
  };

  const clearDockProximity = () => {
    dockRef.current?.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.style.setProperty('--dock-scale', '1');
      tab.style.setProperty('--dock-lift', '0px');
    });
  };

  const openEvidence = (sources, chapterTitle) => setEvidence({ sources, chapterTitle });

  return (
    <main className="website" id="top" data-mode={mode}>
      <div className="scene-layer" aria-hidden="true">
        {webglAvailable ? (
          <Suspense fallback={<div className="scene-fallback" />}>
            <SceneCanvas
              activeChapter={activeChapterIndex + 1}
              storyMode={mode}
              reducedMotion={reducedMotion}
              scrollProgressRef={sceneScrollProgressRef}
            />
          </Suspense>
        ) : (
          <div className="scene-fallback" />
        )}
      </div>
      <div className="scene-veil" aria-hidden="true" />

      <header className="navbar">
        <a className="logo" href="#top" aria-label="Dunzo case study home">
          <img src={dunzoLogo} alt="Dunzo" className="logo-img" />
        </a>
        <div className="nav-context">
          <span>AN INTERACTIVE BUSINESS CASE</span>
          <span className="nav-divider" aria-hidden="true">/</span>
          <span>{mode === 'actual' ? '2015 — 2025' : 'COUNTERFACTUAL'}</span>
        </div>
        <div
          className="story-dock"
          role="tablist"
          aria-label="Choose a story mode"
          ref={dockRef}
          onPointerMove={updateDockProximity}
          onPointerLeave={clearDockProximity}
        >
          {STORY_MODES.map((item) => (
            <button
              key={item.id}
              id={`${item.id}-tab`}
              ref={(node) => { tabRefs.current[item.id] = node; }}
              type="button"
              role="tab"
              className={mode === item.id ? 'mode-tab is-active' : 'mode-tab'}
              aria-selected={mode === item.id}
              aria-controls="story-panel"
              tabIndex={mode === item.id ? 0 : -1}
              onClick={() => {
                setMode(item.id);
                setExpandedChapter(null);
              }}
              onKeyDown={(event) => handleModeKeyDown(event, item.id)}
            >
              <span className="mode-tab-dot" aria-hidden="true" />
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />THE STORY OF A PROMISE</p>
          <h1 id="hero-title">The city was the product.<br /><span>Scale was the test.</span></h1>
          <p className="hero-deck">A Bengaluru task concierge became a quick-commerce bet. Explore the choices, operating economics, and reported outcome—and compare them with a strategy still to be defined.</p>
          <button className="start-button" type="button" onClick={() => scrollToChapter(STRATEGIC_CHAPTERS[0].id)}>
            Explore the five chapters <span aria-hidden="true">↓</span>
          </button>
          <p className="hero-scene-note"><span className="live-dot" aria-hidden="true" />A living city environment · drag to orbit</p>
        </div>
        <div className="hero-side-note" aria-hidden="true">
          <span>CASE FILE 01</span>
          <span className="hero-side-rule" />
          <span>BENGALURU, INDIA</span>
        </div>
        <div className="chronology" aria-label="Supplementary Dunzo chronology">
          <span className="chronology-label">{mode === 'actual' ? 'DOCUMENTED CHRONOLOGY' : 'HISTORICAL REFERENCE'}</span>
          <div className="chronology-events">
            <button type="button" onClick={() => scrollToChapter('core-proposition')}><strong>2015</strong><span>WhatsApp beta</span></button>
            <button type="button" onClick={() => scrollToChapter('strategic-choices')}><strong>2021</strong><span>Dunzo Daily</span></button>
            <button type="button" onClick={() => scrollToChapter('operating-economics')}><strong>FY22–23</strong><span>Economics</span></button>
            <button type="button" onClick={() => scrollToChapter('business-outcome')}><strong>JAN ’25</strong><span>App & web offline</span></button>
          </div>
        </div>
      </section>

      <div
        id="story-panel"
        className="story-panel"
        role="tabpanel"
        aria-labelledby={`${mode}-tab`}
        tabIndex={0}
      >
        <div className="story-intro">
          <span>{mode === 'actual' ? '01 / DOCUMENTED JOURNEY' : '02 / ALTERNATIVE SCENARIO'}</span>
          <p>{mode === 'actual'
            ? 'Facts and analysis are labelled separately. Open a chapter’s evidence panel to inspect sources.'
            : 'This is a counterfactual framework—not a claim about what happened. Strategy content is intentionally pending.'}</p>
        </div>

        <div className="chapter-list">
          {STRATEGIC_CHAPTERS.map((chapter) => {
            const content = story.find((item) => item.id === chapter.id);
            return (
              <StoryChapter
                key={chapter.id}
                chapter={chapter}
                content={content}
                mode={mode}
                isExpanded={expandedChapter === chapter.id}
                onToggle={() => setExpandedChapter((current) => current === chapter.id ? null : chapter.id)}
                onClose={() => setExpandedChapter(null)}
                onOpenSources={openEvidence}
                selectedMetric={selectedMetric}
                onMetricChange={setSelectedMetric}
              />
            );
          })}
        </div>
      </div>

      <nav className="chapter-nav" aria-label="Five strategic chapters">
        <p className="chapter-nav-label">CHAPTERS</p>
        {STRATEGIC_CHAPTERS.map((chapter) => (
          <a
            key={chapter.id}
            href={`#chapter-${chapter.id}`}
            className={activeChapter === chapter.id ? 'chapter-nav-link is-current' : 'chapter-nav-link'}
            aria-current={activeChapter === chapter.id ? 'step' : undefined}
            title={chapter.title}
          >
            <span className="chapter-nav-number">{chapter.number}</span>
            <span className="chapter-nav-title">{chapter.shortTitle}</span>
          </a>
        ))}
      </nav>

      <footer className="footer">
        <span>AN INVESTIGATION INTO DUNZO</span>
        <span>FIVE CHAPTERS · TWO LENSES</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>

      {evidence && (
        <div className="evidence-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setEvidence(null); }}>
          <section
            className="evidence-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="evidence-title"
            ref={dialogRef}
          >
            <div className="evidence-dialog-header">
              <div>
                <p className="micro-label">SOURCE NOTES · {evidence.chapterTitle.toUpperCase()}</p>
                <h2 id="evidence-title">Evidence behind the story</h2>
              </div>
              <button ref={closeDialogRef} className="dialog-close" type="button" onClick={() => setEvidence(null)} aria-label="Close evidence panel">×</button>
            </div>
            <p className="evidence-intro">Read each source in its own context. Reported targets, estimates, and allegations are labelled as such in the chapter.</p>
            <ol className="source-list">
              {evidence.sources.map((source) => (
                <li key={source.url}>
                  <div className="source-meta"><span>{source.publisher}</span><span>{source.date}</span></div>
                  <h3>{source.title}</h3>
                  <p>{source.context}</p>
                  <a href={source.url} target="_blank" rel="noreferrer noopener">Open original source <span aria-hidden="true">↗</span></a>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
