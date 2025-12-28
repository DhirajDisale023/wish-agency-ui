// DarkModeToggle.jsx
export default function DarkModeToggle() {
  const toggle = () =>
    document.documentElement.classList.toggle("dark");

  return (
    <button
      onClick={toggle}
      className="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700"
    >
      🌙
    </button>
  );
}
