import { useEffect, useRef } from 'react';

export const FallingLinesCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let lines = [];
    const COLUMNS = 15; // ~14-16 columns

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initLines();
    };

    const initLines = () => {
      lines = [];
      const colWidth = canvas.width / COLUMNS;
      
      for (let i = 0; i < COLUMNS; i++) {
        lines.push({
          x: i * colWidth + colWidth / 2,
          y: Math.random() * canvas.height,
          length: Math.random() * 50 + 50, // 50-100px tall
          speed: Math.random() * 0.4 + 0.3, // 0.3-0.7px per frame
          opacity: Math.random() * 0.06 + 0.04 // 0.04-0.10
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      lines.forEach(line => {
        ctx.beginPath();
        ctx.moveTo(line.x, line.y);
        ctx.lineTo(line.x, line.y + line.length);
        ctx.strokeStyle = `rgba(200, 255, 0, ${line.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        line.y += line.speed;

        if (line.y > canvas.height) {
          line.y = -line.length;
          line.x = (Math.floor(Math.random() * COLUMNS)) * (canvas.width / COLUMNS) + (canvas.width / COLUMNS) / 2;
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize();
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none opacity-35"
    />
  );
};
