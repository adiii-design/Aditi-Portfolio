import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import './TrueFocus.css';

export function TrueFocus({
  sentence = 'ADITI KHANDU|SASANE',
  lineSeparator = '|',
  separator = ' ',
  manualMode = false,
  blurAmount = 5,
  borderColor = '#8B5CF6',
  glowColor = 'rgba(139, 92, 246, 0.45)',
  animationDuration = 0.5,
  pauseBetweenAnimations = 1,
  focusScale = 1,
  cornerSize = 20,
  borderWidth = 3,
  reducedMotion = false,
  wordVariants = ['solid', 'solid', 'purple'],
  className = '',
}) {
  const lines = sentence.split(lineSeparator).map((line) => line.split(separator));
  const totalWords = lines.reduce((sum, line) => sum + line.length, 0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastActiveIndex, setLastActiveIndex] = useState(null);
  const containerRef = useRef(null);
  const wordRefs = useRef([]);
  const [focusRect, setFocusRect] = useState({ x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    if (manualMode || reducedMotion || totalWords === 0) return undefined;

    const interval = window.setInterval(
      () => {
        setCurrentIndex((prev) => (prev + 1) % totalWords);
      },
      (animationDuration + pauseBetweenAnimations) * 1000
    );

    return () => window.clearInterval(interval);
  }, [manualMode, reducedMotion, animationDuration, pauseBetweenAnimations, totalWords]);

  useEffect(() => {
    const updateRect = () => {
      const activeEl = wordRefs.current[currentIndex];
      const containerEl = containerRef.current;
      if (!activeEl || !containerEl) return;

      const parentRect = containerEl.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();

      setFocusRect({
        x: activeRect.left - parentRect.left,
        y: activeRect.top - parentRect.top,
        width: activeRect.width,
        height: activeRect.height,
      });
    };

    updateRect();
    window.addEventListener('resize', updateRect);
    return () => window.removeEventListener('resize', updateRect);
  }, [currentIndex, totalWords]);

  const handleMouseEnter = (index) => {
    if (!manualMode) return;
    setLastActiveIndex(index);
    setCurrentIndex(index);
  };

  const handleMouseLeave = () => {
    if (!manualMode || lastActiveIndex === null) return;
    setCurrentIndex(lastActiveIndex);
  };

  const lineGroups = lines.map((lineWords, lineIdx) => {
    const start = lines.slice(0, lineIdx).reduce((sum, prev) => sum + prev.length, 0);
    return {
      words: lineWords.map((word, idx) => ({ word, wordIndex: start + idx })),
    };
  });

  return (
    <span
      ref={containerRef}
      className={`true-focus ${className}`.trim()}
      style={{
        '--tf-border-color': borderColor,
        '--tf-glow-color': glowColor,
        '--tf-corner-size': `${cornerSize}px`,
        '--tf-border-width': `${borderWidth}px`,
      }}
    >
      {lineGroups.map((group, lineIdx) => (
        <span key={`line-${lineIdx}`} className="true-focus__line">
          {group.words.map(({ word, wordIndex }) => {
            const isActive = reducedMotion || wordIndex === currentIndex;
            const variant = wordVariants[wordIndex] || 'solid';

            return (
              <span
                key={`${word}-${wordIndex}`}
                ref={(el) => {
                  wordRefs.current[wordIndex] = el;
                }}
                className={`true-focus__word true-focus__word--${variant} ${
                  isActive ? 'true-focus__word--active' : ''
                }`}
                style={{
                  filter: isActive ? 'blur(0px)' : `blur(${blurAmount}px)`,
                  transform: isActive ? `scale(${focusScale})` : 'scale(1)',
                  transition: reducedMotion
                    ? 'none'
                    : `filter ${animationDuration}s ease, transform ${animationDuration}s ease`,
                }}
                onMouseEnter={() => handleMouseEnter(wordIndex)}
                onMouseLeave={handleMouseLeave}
              >
                {word}
              </span>
            );
          })}
        </span>
      ))}

      {!reducedMotion && focusRect.width > 0 && (
        <motion.span
          className="true-focus__frame"
          aria-hidden="true"
          animate={{
            x: focusRect.x,
            y: focusRect.y,
            width: focusRect.width,
            height: focusRect.height,
            opacity: 1,
          }}
          transition={{
            duration: animationDuration,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="true-focus__corner true-focus__corner--tl" />
          <span className="true-focus__corner true-focus__corner--tr" />
          <span className="true-focus__corner true-focus__corner--bl" />
          <span className="true-focus__corner true-focus__corner--br" />
        </motion.span>
      )}
    </span>
  );
}

export default TrueFocus;
