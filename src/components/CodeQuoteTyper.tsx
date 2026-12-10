import React, { useEffect, useState } from 'react';
import { CODE_QUOTES } from '../data/portfolioData';
import { Check, Copy, Pause, Play, SkipForward, Terminal } from 'lucide-react';

export const CodeQuoteTyper: React.FC = () => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeQuote = CODE_QUOTES[quoteIdx];
  const fullText = activeQuote.code;
  const typedText = fullText.slice(0, charCount);
  const isComplete = charCount >= fullText.length;

  useEffect(() => {
    if (isPaused) return;

    if (!isComplete) {
      const delay = fullText[charCount] === '\n' ? 95 : 22;
      const timer = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, delay);
      return () => window.clearTimeout(timer);
    }

    const holdTimer = window.setTimeout(() => {
      setQuoteIdx((prev) => (prev + 1) % CODE_QUOTES.length);
      setCharCount(0);
    }, 4200);

    return () => window.clearTimeout(holdTimer);
  }, [charCount, fullText, isComplete, isPaused]);

  const handleNext = () => {
    setQuoteIdx((prev) => (prev + 1) % CODE_QUOTES.length);
    setCharCount(0);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeQuote.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="code-quote-card" aria-label="Live code formatted quote">
      <div className="code-quote-header">
        <div className="code-quote-dots">
          <span className="dot dot-red" />
          <span className="dot dot-amber" />
          <span className="dot dot-green" />
          <span className="code-filename">
            <Terminal size={12} />
            {activeQuote.filename}
          </span>
        </div>

        <div className="code-quote-meta">
          <span className="code-category-pill">{activeQuote.category}</span>
          <button
            type="button"
            className="icon-mini-btn"
            onClick={() => setIsPaused((p) => !p)}
            title={isPaused ? 'Resume typing' : 'Pause typing'}
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
          </button>
          <button
            type="button"
            className="icon-mini-btn"
            onClick={handleNext}
            title="Next code quote"
          >
            <SkipForward size={12} />
          </button>
          <button
            type="button"
            className="icon-mini-btn"
            onClick={handleCopy}
            title="Copy snippet"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
          </button>
        </div>
      </div>

      <pre className="code-quote-body">
        <code>
          {typedText}
          <span className="typing-cursor" aria-hidden="true">
            |
          </span>
        </code>
      </pre>

      <div className="code-quote-footer">
        <span className="code-lang-tag">{activeQuote.language.toUpperCase()}</span>
        <span className="code-author-tag">— {activeQuote.author}</span>
        <span className="code-index-tag">
          0{quoteIdx + 1} / 0{CODE_QUOTES.length}
        </span>
      </div>
    </div>
  );
};
