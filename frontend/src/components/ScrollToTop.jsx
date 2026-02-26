import { useState, useEffect } from "react";
import { FiArrowUp } from "react-icons/fi";

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Show the button only when the user scrolls down a bit (300px)
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll back to the top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    // Cleanup event listener on unmount
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-[99]">
      <button
        type="button"
        onClick={scrollToTop}
        className={`p-3 bg-indigo-600 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-indigo-700 hover:-translate-y-1 ${
          isVisible ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <FiArrowUp size={24} />
      </button>
    </div>
  );
}

export default ScrollToTop;
