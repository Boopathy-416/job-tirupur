import { useEffect, useRef, useState } from "react";

export default function Marquee({
  text = "🚀 JOB UPDATES • APPLY NOW • GOVERNMENT JOBS • ",
  speed = 60, // pixels per second
  direction = "left", // "left" | "right"
}) {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  const [paused, setPaused] = useState(false);
  const position = useRef(0);
  const lastTime = useRef(performance.now());
  const isDragging = useRef(false);
  const startX = useRef(0);

  /* 🎥 RAF based smooth motion */
  useEffect(() => {
    const animate = (time) => {
      if (!paused && contentRef.current) {
        const delta = time - lastTime.current;
        const move = (speed * delta) / 1000;

        position.current += direction === "left" ? -move : move;

        const width = contentRef.current.offsetWidth / 2;

        if (Math.abs(position.current) >= width) {
          position.current = 0;
        }

        contentRef.current.style.transform = `translateX(${position.current}px)`;
      }

      lastTime.current = time;
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [paused, speed, direction]);

  /* 🖱️ Drag support */
  const onMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.clientX;
    setPaused(true);
  };

  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - startX.current;
    startX.current = e.clientX;
    position.current += dx;
  };

  const onMouseUp = () => {
    isDragging.current = false;
    setPaused(false);
  };

  return (
    <div
      ref={containerRef}
      style={{
        overflow: "hidden",
        width: "100%",
        background: "#9e6b22",
        color: "#fff",
        padding: "16px 0",
        cursor: "grab",
        userSelect: "none",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
    >
      <div className="tracking-widest"
        ref={contentRef}
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          willChange: "transform",
        }}
      >
        <span style={{ fontSize: "12.5px", marginRight: "60px" }}>
          {text}
        </span>
        <span style={{ fontSize: "12.5px", marginRight: "60px" }}>
          {text}
        </span>
      </div>
    </div>
  );
}
