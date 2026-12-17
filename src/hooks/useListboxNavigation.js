import { useState } from "react";

export default function useListboxNavigation() {
  const [activeIndex, setActiveIndex] = useState(0);

  function handleKeyDown(event, count, onEnter) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(count - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(count - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      onEnter?.();
    }
  }

  return { activeIndex, setActiveIndex, handleKeyDown };
}
