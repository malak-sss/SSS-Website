import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from '../../i18n/LanguageContext.jsx';

export function Typewriter({
  text,
  speed = 100,
  cursor = '',
  loop = false,
  deleteSpeed = 50,
  delay = 1500,
  className,
  renderText,
  onComplete,
}) {
  const { translate } = useLanguage();
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [textArrayIndex, setTextArrayIndex] = useState(0);
  const hasCompletedRef = useRef(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const textArray = (Array.isArray(text) ? text : [text]).map((item) => translate(item));
  const currentText = textArray[textArrayIndex] || '';

  useEffect(() => {
    setDisplayText('');
    setCurrentIndex(0);
    setIsDeleting(false);
    setTextArrayIndex(0);
    hasCompletedRef.current = false;
  }, [text, speed, translate]);

  useEffect(() => {
    if (!currentText) return undefined;

    if (reducedMotion) {
      setDisplayText(currentText);
      if (!hasCompletedRef.current) {
        hasCompletedRef.current = true;
        onComplete?.();
      }
      return undefined;
    }

    let deleteTimer;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentIndex < currentText.length) {
          setDisplayText((prev) => prev + currentText[currentIndex]);
          setCurrentIndex((prev) => prev + 1);
        } else if (loop) {
          deleteTimer = setTimeout(() => setIsDeleting(true), delay);
        } else if (!hasCompletedRef.current) {
          hasCompletedRef.current = true;
          onComplete?.();
        }
      } else if (displayText.length > 0) {
        setDisplayText((prev) => prev.slice(0, -1));
      } else {
        setIsDeleting(false);
        setCurrentIndex(0);
        setTextArrayIndex((prev) => (prev + 1) % textArray.length);
      }
    }, isDeleting ? deleteSpeed : speed);

    return () => {
      clearTimeout(timeout);
      clearTimeout(deleteTimer);
    };
  }, [
    currentIndex,
    isDeleting,
    currentText,
    loop,
    speed,
    deleteSpeed,
    delay,
    displayText,
    textArray.length,
    onComplete,
    reducedMotion,
  ]);

  if (renderText) {
    return renderText(
      displayText,
      cursor ? <span className="animate-pulse">{cursor}</span> : null,
    );
  }

  return (
    <span className={className}>
      {displayText}
      {cursor ? <span className="animate-pulse">{cursor}</span> : null}
    </span>
  );
}

Typewriter.propTypes = {
  text: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]).isRequired,
  speed: PropTypes.number,
  cursor: PropTypes.string,
  loop: PropTypes.bool,
  deleteSpeed: PropTypes.number,
  delay: PropTypes.number,
  className: PropTypes.string,
  renderText: PropTypes.func,
  onComplete: PropTypes.func,
};
