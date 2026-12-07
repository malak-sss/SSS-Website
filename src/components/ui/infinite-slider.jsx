import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import useMeasure from 'react-use-measure';

export function InfiniteSlider({
  children,
  gap = 16,
  mobileGap,
  mobileBreakpoint = 640,
  duration = 25,
  durationOnHover,
  direction = 'horizontal',
  reverse = false,
  className,
}) {
  const [ref, { width, height }] = useMeasure();
  const translation = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [key, setKey] = useState(0);
  const [resolvedGap, setResolvedGap] = useState(gap);
  const currentDuration = isHovered && durationOnHover ? durationOnHover : duration;

  useEffect(() => {
    if (mobileGap === undefined || typeof window === 'undefined') {
      setResolvedGap(gap);
      return undefined;
    }

    const mediaQuery = window.matchMedia(`(max-width: ${mobileBreakpoint}px)`);
    const syncGap = () => setResolvedGap(mediaQuery.matches ? mobileGap : gap);

    syncGap();
    mediaQuery.addEventListener('change', syncGap);

    return () => mediaQuery.removeEventListener('change', syncGap);
  }, [gap, mobileGap, mobileBreakpoint]);

  useEffect(() => {
    if (reducedMotion) {
      translation.set(0);
      return undefined;
    }
    const size = direction === 'horizontal' ? width : height;
    if (!size) return undefined;

    const contentSize = size + resolvedGap;
    const from = reverse ? -contentSize : 0;
    const to = reverse ? 0 : -contentSize;
    let controls;

    if (isTransitioning) {
      const distance = Math.abs(translation.get() - to);
      controls = animate(translation, [translation.get(), to], {
        ease: 'linear',
        duration: currentDuration * (distance / contentSize),
        onComplete: () => {
          setIsTransitioning(false);
          setKey((prevKey) => prevKey + 1);
        },
      });
    } else {
      controls = animate(translation, [from, to], {
        ease: 'linear',
        duration: currentDuration,
        repeat: Infinity,
        repeatType: 'loop',
        repeatDelay: 0,
        onRepeat: () => {
          translation.set(from);
        },
      });
    }

    return () => controls?.stop();
  }, [
    key,
    translation,
    currentDuration,
    width,
    height,
    resolvedGap,
    isTransitioning,
    direction,
    reverse,
    reducedMotion,
  ]);

  const hoverProps = durationOnHover
    ? {
        onHoverStart: () => {
          setIsHovered(true);
          setIsTransitioning(true);
        },
        onHoverEnd: () => {
          setIsHovered(false);
          setIsTransitioning(true);
        },
      }
    : {};

  return (
    <div className={`infinite-slider ${className || ''}`}>
      <motion.div
        className="infinite-slider-track"
        style={{
          ...(direction === 'horizontal' ? { x: translation } : { y: translation }),
          gap: `${resolvedGap}px`,
          flexDirection: direction === 'horizontal' ? 'row' : 'column',
        }}
        {...hoverProps}
      >
        <div
          className="infinite-slider-set"
          ref={ref}
          style={{
            gap: `${resolvedGap}px`,
            flexDirection: direction === 'horizontal' ? 'row' : 'column',
          }}
        >
          {children}
        </div>
        <div
          className="infinite-slider-set"
          aria-hidden="true"
          style={{
            gap: `${resolvedGap}px`,
            flexDirection: direction === 'horizontal' ? 'row' : 'column',
          }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}

InfiniteSlider.propTypes = {
  children: PropTypes.node.isRequired,
  gap: PropTypes.number,
  mobileGap: PropTypes.number,
  mobileBreakpoint: PropTypes.number,
  duration: PropTypes.number,
  durationOnHover: PropTypes.number,
  direction: PropTypes.oneOf(['horizontal', 'vertical']),
  reverse: PropTypes.bool,
  className: PropTypes.string,
};

InfiniteSlider.defaultProps = {
  durationOnHover: undefined,
  mobileGap: undefined,
  className: undefined,
};
