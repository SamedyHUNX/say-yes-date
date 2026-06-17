import React, { useEffect, useRef } from 'react';

interface Heart {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  angle: number;
  angleSpeed: number;
  pulseSpeed: number;
  scale: number;
}

export const FloatingHearts: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let hearts: Heart[] = [];
    const maxHearts = 40;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const createHeart = (initY = false): Heart => {
      const size = Math.random() * 15 + 8;
      return {
        x: Math.random() * canvas.width,
        y: initY ? Math.random() * canvas.height : canvas.height + size * 2,
        size,
        speedY: Math.random() * 1.2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.6,
        opacity: Math.random() * 0.4 + 0.2,
        angle: Math.random() * Math.PI * 2,
        angleSpeed: (Math.random() - 0.5) * 0.02,
        pulseSpeed: Math.random() * 0.05 + 0.02,
        scale: 1,
      };
    };

    // Initialize hearts
    for (let i = 0; i < maxHearts; i++) {
      hearts.push(createHeart(true));
    }

    const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.beginPath();
      ctx.translate(x, y);
      
      // Draw a perfect path for heart
      ctx.moveTo(0, -size / 4);
      ctx.bezierCurveTo(size / 2, -size * 0.9, size * 1.3, -size * 0.3, 0, size * 0.95);
      ctx.bezierCurveTo(-size * 1.3, -size * 0.3, -size / 2, -size * 0.9, 0, -size / 4);
      
      ctx.fillStyle = `rgba(255, 77, 141, ${opacity})`;
      ctx.shadowBlur = 15;
      ctx.shadowColor = 'rgba(255, 77, 141, 0.4)';
      ctx.fill();
      ctx.restore();
    };

    const update = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      hearts.forEach((heart, index) => {
        // Update positions
        heart.y -= heart.speedY;
        heart.x += heart.speedX + Math.sin(heart.angle) * 0.3;
        heart.angle += heart.angleSpeed;
        
        // Pulse size slightly
        heart.scale = 1 + Math.sin(Date.now() * heart.pulseSpeed) * 0.08;

        // Draw the heart
        drawHeart(ctx, heart.x, heart.y, heart.size * heart.scale, heart.opacity);

        // Recycle heart if it goes off screen
        if (heart.y < -heart.size * 2) {
          hearts[index] = createHeart(false);
        }
      });

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
        background: 'linear-gradient(135deg, #0b0716 0%, #190e29 50%, #0d0617 100%)',
      }}
    />
  );
};
