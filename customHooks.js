// src/hooks/useTypewriter.js
// ─────────────────────────────────────────────
// Cycles through an array of words, typing and
// deleting each one at configurable speeds.
// ─────────────────────────────────────────────
import { useState, useEffect } from 'react';

export function useTypewriter(words, typingSpeed = 80) {
  const [display,  setDisplay]  = useState('');
  const [wIdx,     setWIdx]     = useState(0);
  const [cIdx,     setCIdx]     = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wIdx];
    const delay   = deleting ? typingSpeed / 2 : typingSpeed;

    const id = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, cIdx + 1));
        if (cIdx + 1 === current.length) {
          // Pause before deleting
          setTimeout(() => setDeleting(true), 1800);
        } else {
          setCIdx(c => c + 1);
        }
      } else {
        setDisplay(current.slice(0, cIdx - 1));
        if (cIdx === 0) {
          setDeleting(false);
          setWIdx(i => (i + 1) % words.length);
        } else {
          setCIdx(c => c - 1);
        }
      }
    }, delay);

    return () => clearTimeout(id);
  }, [display, cIdx, deleting, wIdx, words, typingSpeed]);

  return display;
}

// ─────────────────────────────────────────────
// src/hooks/useScrollReveal.js
// Attaches an IntersectionObserver to a ref and
// adds class "visible" when the element enters
// the viewport. Pair with CSS:
//   .scroll-reveal { opacity:0; transform:translateY(28px); transition: … }
//   .scroll-reveal.visible { opacity:1; transform:translateY(0); }
// ─────────────────────────────────────────────
import { useRef, useEffect } from 'react';

export function useScrollReveal(threshold = 0.1) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return ref;
}

// ─────────────────────────────────────────────
// src/hooks/useActiveSection.js
// Tracks which section id is currently visible
// in the viewport. Used to highlight the active
// nav link.
// ─────────────────────────────────────────────
import { useState, useEffect } from 'react';

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);  // eslint-disable-line react-hooks/exhaustive-deps

  return active;
}
