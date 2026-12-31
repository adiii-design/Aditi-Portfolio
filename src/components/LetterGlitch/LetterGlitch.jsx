import { useEffect, useRef } from 'react';
import './LetterGlitch.css';

const LETTERS_AND_SYMBOLS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$&*()-_+=/[]{};:<>.,';

export function LetterGlitch({
  glitchColors = ['#8B5CF6', '#A855F7', '#06B6D4'],
  glitchSpeed = 50,
  centerVignette = true,
  outerVignette = true,
  smooth = true,
  reducedMotion = false,
  className = '',
}) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const letters = useRef([]);
  const grid = useRef({ columns: 0, rows: 0 });
  const context = useRef(null);
  const lastGlitchTime = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    context.current = ctx;

    const getRandomChar = () =>
      LETTERS_AND_SYMBOLS[Math.floor(Math.random() * LETTERS_AND_SYMBOLS.length)];

    const getRandomColor = () =>
      glitchColors[Math.floor(Math.random() * glitchColors.length)];

    const hexToRgb = (hex) => {
      const shorthand = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
      const normalized = hex.replace(shorthand, (_, r, g, b) => r + r + g + g + b + b);
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(normalized);
      return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
          }
        : null;
    };

    const interpolateColor = (start, end, factor) => {
      const r = Math.round(start.r + (end.r - start.r) * factor);
      const g = Math.round(start.g + (end.g - start.g) * factor);
      const b = Math.round(start.b + (end.b - start.b) * factor);
      return `rgb(${r}, ${g}, ${b})`;
    };

    const getCellMetrics = (width) => {
      const isMobile = width < 640;
      return {
        fontSize: isMobile ? 14 : 16,
        charWidth: isMobile ? 14 : 12,
        charHeight: isMobile ? 24 : 21,
      };
    };

    const parseColorToRgb = (value) => {
      if (typeof value !== 'string') return null;
      const rgbMatch = /^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i.exec(value);
      if (rgbMatch) {
        return {
          r: parseInt(rgbMatch[1], 10),
          g: parseInt(rgbMatch[2], 10),
          b: parseInt(rgbMatch[3], 10),
        };
      }
      return hexToRgb(value);
    };

    const initLetters = (columns, rows) => {
      grid.current = { columns, rows };
      const total = columns * rows;
      letters.current = Array.from({ length: total }, () => {
        const initialColor = getRandomColor();
        return {
          char: getRandomChar(),
          color: initialColor,
          startColor: initialColor,
          targetColor: getRandomColor(),
          colorProgress: 1,
        };
      });
    };

    const drawLetters = () => {
      if (!context.current || letters.current.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const { charWidth, charHeight, fontSize } = getCellMetrics(rect.width);
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
      ctx.textBaseline = 'top';

      letters.current.forEach((letter, index) => {
        const x = (index % grid.current.columns) * charWidth;
        const y = Math.floor(index / grid.current.columns) * charHeight;
        ctx.fillStyle = letter.color;
        ctx.fillText(letter.char, x, y);
      });

      // Occasional subtle horizontal glitch streaks
      if (!reducedMotion && Math.random() < 0.22) {
        const streakY = Math.random() * rect.height;
        const streakW = 60 + Math.random() * 140;
        const streakX = Math.random() * Math.max(20, rect.width - streakW);
        ctx.fillStyle = Math.random() < 0.5 ? 'rgba(139, 92, 246, 0.28)' : 'rgba(6, 182, 212, 0.24)';
        ctx.fillRect(streakX, streakY, streakW, 1.5);
      }
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const { charWidth, charHeight } = getCellMetrics(rect.width);
      const columns = Math.ceil(rect.width / charWidth);
      const rows = Math.ceil(rect.height / charHeight);
      initLetters(columns, rows);
      drawLetters();
    };

    const updateLetters = () => {
      if (letters.current.length === 0) return;
      const isMobile = window.innerWidth < 640;
      const updateCount = Math.max(1, Math.floor(letters.current.length * (isMobile ? 0.025 : 0.045)));
      for (let i = 0; i < updateCount; i++) {
        const index = Math.floor(Math.random() * letters.current.length);
        const item = letters.current[index];
        if (!item) continue;
        item.char = getRandomChar();
        item.startColor = item.color;
        item.targetColor = getRandomColor();
        if (!smooth) {
          item.color = item.targetColor;
          item.colorProgress = 1;
        } else {
          item.colorProgress = 0;
        }
      }
    };

    const handleSmoothTransitions = () => {
      let needsRedraw = false;
      letters.current.forEach((letter) => {
        if (letter.colorProgress < 1) {
          letter.colorProgress = Math.min(1, letter.colorProgress + 0.05);
          const startRgb = parseColorToRgb(letter.startColor);
          const endRgb = parseColorToRgb(letter.targetColor);
          if (startRgb && endRgb) {
            letter.color = interpolateColor(startRgb, endRgb, letter.colorProgress);
            needsRedraw = true;
          }
        }
      });
      if (needsRedraw) {
        drawLetters();
      }
    };

    const animate = (now) => {
      if (now - lastGlitchTime.current >= glitchSpeed) {
        updateLetters();
        drawLetters();
        lastGlitchTime.current = now;
      }
      if (smooth) {
        handleSmoothTransitions();
      }
      animationRef.current = window.requestAnimationFrame(animate);
    };

    resizeCanvas();
    if (!reducedMotion) {
      animationRef.current = window.requestAnimationFrame(animate);
    }

    let resizeTimer;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeCanvas();
      }, 120);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.cancelAnimationFrame(animationRef.current);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [glitchColors, glitchSpeed, smooth, reducedMotion]);

  return (
    <div className={`letter-glitch ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} className="letter-glitch__canvas" />
      {outerVignette && <div className="letter-glitch__outer-vignette" />}
      {centerVignette && <div className="letter-glitch__center-vignette" />}
    </div>
  );
}

export default LetterGlitch;
