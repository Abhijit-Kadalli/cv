"use client";

export default function ThemeToggle() {
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => {
        const current =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "dark"
            : "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
      }}
      aria-label="Toggle color theme"
      title="Toggle color theme"
    >
      <span className="theme-label-light">Dark</span>
      <span className="theme-label-dark">Light</span>
    </button>
  );
}
