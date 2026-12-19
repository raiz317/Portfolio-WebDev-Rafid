import { useEffect, useState } from 'react';

export function useTypewriter(words, enabled = true) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!enabled || !words?.length) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setText(words[0]);
      return undefined;
    }

    const currentWord = words[wordIndex % words.length];
    let delay = deleting ? 42 : 88;

    if (!deleting && text === currentWord) delay = 1450;
    if (deleting && text === '') delay = 260;

    const timer = window.setTimeout(() => {
      if (!deleting && text === currentWord) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setWordIndex((index) => (index + 1) % words.length);
      } else {
        setText(currentWord.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, enabled, text, wordIndex, words]);

  return text;
}
