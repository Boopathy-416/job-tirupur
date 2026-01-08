import { useRef, useState } from "react";
import { categories } from "../../data/categories";

export default function CategoryNav({ setActiveCategory, activeCategory }) {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Mouse Down: Start dragging
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  // Mouse Leave/Up: Stop dragging
  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Mouse Move: Calculate scroll
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Multiply by 2 for faster scrolling
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div
      ref={scrollRef}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseUpOrLeave}
      onMouseUp={handleMouseUpOrLeave}
      onMouseMove={handleMouseMove}
      className={`
        flex overflow-x-auto gap-4 px-4 py-3 opacity-90 md:border-t-2 border-white
        scrollbar-hide cursor-grab select-none active:cursor-grabbing
        ${isDragging ? "scroll-smooth-none" : "scroll-smooth"}
      `}
      style={{
        scrollbarWidth: 'none', // For Firefox
        msOverflowStyle: 'none', // For IE/Edge
      }}
    >
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => {
            if (!isDragging) setActiveCategory(cat);
          }}
          className={`
            whitespace-nowrap px-6 py-2 cursor-pointer  rounded-full border transition-all duration-500
            ${activeCategory === cat 
              ? "bg-yellow-200 text-black font-bold  backdrop-opacity-80 border-yellow-400 shadow-md" 
              : "bg-black/20 text-white  tracking-widest border-transparent opacity-80 hover:opacity-100 hover:text-black hover:bg-gray-200"}
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}