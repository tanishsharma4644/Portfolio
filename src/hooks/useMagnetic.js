import { useEffect, useRef } from 'react';

export const useMagnetic = (ref) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let rafId;
    let boundRect = element.getBoundingClientRect();
    
    // Setup resize observer to keep bounds updated
    const resizeObserver = new ResizeObserver(() => {
      boundRect = element.getBoundingClientRect();
    });
    resizeObserver.observe(element);
    
    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = boundRect;
      
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;
      
      // Calculate distance to center
      const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);
      
      // Magnetic radius 80px
      if (distance < 80) {
        // move button by 30% of distance
        const moveX = distanceX * 0.3;
        const moveY = distanceY * 0.3;
        
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          element.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
      } else {
        reset();
      }
    };
    
    const reset = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        element.style.transform = 'translate(0px, 0px)';
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    element.addEventListener('mouseleave', reset);
    
    // Add touch support to reset
    window.addEventListener('touchend', reset);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      element.removeEventListener('mouseleave', reset);
      window.removeEventListener('touchend', reset);
      resizeObserver.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [ref]);
};
