export default function ThemeToggle({ dark, setDark }) {
  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-3 py-1.5 rounded-xl border"
    >
      {dark ? '🌞' : '🌙'}
    </button>
  );
}
