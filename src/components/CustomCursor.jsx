import { useEffect, useRef, useState } from 'react';

export const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Check if device supports hover
    const isTouchDevice = matchMedia('(hover: none)').matches;
    if (isTouchDevice) return;

    let dotX = window.innerWidth / 2;
    let dotY = window.innerHeight / 2;
    let ringX = window.innerWidth / 2;
    let ringY = window.innerHeight / 2;
    let rafId;

    const updateCursor = () => {
      // Direct position for dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(calc(${dotX}px - 50%), calc(${dotY}px - 50%)) scale(${isHovering ? 0 : 1})`;
      }
      
      // Lerp for ring
      ringX += (dotX - ringX) * 0.12;
      ringY += (dotY - ringY) * 0.12;
      
      if (ringRef.current) {
        const scale = isHovering ? 1.5 : 1;
        const bg = isHovering ? 'rgba(200, 255, 0, 0.08)' : 'transparent';
        ringRef.current.style.transform = `translate(calc(${ringX}px - 50%), calc(${ringY}px - 50%)) scale(${scale})`;
        ringRef.current.style.backgroundColor = bg;
      }
      
      rafId = requestAnimationFrame(updateCursor);
    };

    const onMouseMove = (e) => {
      dotX = e.clientX;
      dotY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    const checkHover = (e) => {
      const target = e.target;
      const isClickable = target.closest('a, button, input, textarea, [role="button"]');
      setIsHovering(!!isClickable);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseover', checkHover);
    
    rafId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseover', checkHover);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible, isHovering]);

  if (matchMedia('(hover: none)').matches) return null;

  return (
    <>
      <div 
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-acid pointer-events-none z-[9999] transition-transform duration-200"
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      <div 
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border border-acid/40 pointer-events-none z-[9998] transition-colors duration-200"
        style={{ opacity: isVisible ? 1 : 0 }}
      />
    </>
  );
};
