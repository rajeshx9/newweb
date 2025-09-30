import React, { useMemo } from 'react';

const AnimatedBackground = ({ children, className }) => {
  const particles = useMemo(() => {
    const particleCount = 200;
    return Array.from({ length: particleCount }).map((_, i) => {
      const size = Math.floor(Math.random() * 8) + 1; // 1px to 8px
      const animationDuration = Math.random() * 9000 + 28000; // 28s to 37s
      const animationDelay = Math.random() * 37000; // 0s to 37s
      const circleAnimationDelay = Math.random() * 4000; // 0s to 4s

      // Corresponds to SCSS: random(100) + vw
      const startX = Math.random() * 100;
      const endX = Math.random() * 100;

      // Corresponds to SCSS: $startPositionY: random(10) + 100;
      const startY = Math.random() * 10 + 100; // Starts below the viewport
      // Corresponds to SCSS: to { transform: translate3d(..., -$startPositionY - random(30) + vh, 0); }
      const endY = -startY - (Math.random() * 30); // Ends above the viewport

      const style = {
        width: `${size}px`,
        height: `${size}px`,
        '--start-x': `${startX}vw`,
        '--end-x': `${endX}vw`,
        '--start-y': `${startY}vh`, // Start below the viewport
        '--end-y': `${endY}vh`,   // End above the viewport
        animationName: 'move-frames',
        animationDuration: `${animationDuration}ms`,
        animationDelay: `${animationDelay}ms`,
      };

      return (
        <div key={`particle-${i}`} className="circle-container" style={style}>
          <div className="circle" style={{ animationDelay: `${circleAnimationDelay}ms` }}></div>
        </div>
      );
    });
  }, []);

  return <div className={`relative overflow-hidden ${className}`}><div className="background-mask">{particles}</div>{children}</div>;
};

export default AnimatedBackground;