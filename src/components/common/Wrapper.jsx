import { useLocalStorage, useTheme } from "../../hooks";
import { cn } from "../../utils/cn";

const Wrapper = ({ imgSrc = "", alt, className, imageClassName }) => {
  const path = window.location.pathname;

  const [allCompleted, setAllCompleted] = useLocalStorage("bbg_completed_chapters", {});
  const completed = !!allCompleted[path];

  const { theme, toggleTheme } = useTheme();

  const toggle = () => {
    setAllCompleted({ ...allCompleted, [path]: !allCompleted[path] });
  };

  return (
    <div className={cn("min-h-screen bg-white dark:bg-black transition-colors duration-300 pb-16", className)}>

      {/* Floating theme toggle */}
      <button
        onClick={toggleTheme}
        title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full flex items-center justify-center shadow-lg
          bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700
          hover:scale-110 active:scale-95 transition-all duration-200 text-xl"
      >
        {theme === "dark" ? "☀️" : "🌙"}
      </button>

      {/* Diagram image
          In dark mode: invert(1) flips black↔white, hue-rotate(180deg) restores natural hues.
          This turns white-background diagrams into dark-background diagrams cleanly. */}
      <img
        className={cn(
          "w-[60%] mx-auto object-cover transition-all duration-300",
          "dark:[filter:invert(1)_hue-rotate(180deg)]",
          imageClassName
        )}
        src={imgSrc}
        alt={alt}
      />

      {/* Mark as Complete button */}
      <div className="flex justify-center mt-10">
        <button
          onClick={toggle}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 shadow-sm active:scale-95
            ${completed
              ? "bg-green-500 border-green-500 text-white hover:bg-green-600 hover:border-green-600"
              : "bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-green-50 dark:hover:bg-green-950 hover:border-green-400 dark:hover:border-green-700 hover:text-green-600 dark:hover:text-green-400"
            }`}
        >
          <span
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs transition-all duration-200
              ${completed ? "bg-white border-white text-green-500" : "border-gray-400 dark:border-gray-500"}`}
          >
            {completed ? "✓" : ""}
          </span>
          {completed ? "Completed!" : "Mark as Complete"}
        </button>
      </div>
    </div>
  );
};

export default Wrapper;
