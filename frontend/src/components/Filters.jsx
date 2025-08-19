export default function Filters({ value, onChange }) {
  const set = (k, v) => onChange({ ...value, [k]: v });
  return (
    <div className="p-3 rounded-2xl bg-white dark:bg-gray-900 border flex flex-wrap gap-2">
      <input
        placeholder="Search name"
        value={value.q}
        onChange={(e) => set("q", e.target.value)}
        className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
      />
      <input
        placeholder="Role"
        value={value.role}
        onChange={(e) => set("role", e.target.value)}
        className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
      />
      <select
        value={value.status}
        onChange={(e) => set("status", e.target.value)}
        className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
      >
        <option value="">All</option>
        {["Applied", "Interview", "Offer", "Rejected"].map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <input
        type="number"
        placeholder="Min exp"
        value={value.minExp}
        onChange={(e) => set("minExp", e.target.value)}
        className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 w-24"
      />
      <input
        type="number"
        placeholder="Max exp"
        value={value.maxExp}
        onChange={(e) => set("maxExp", e.target.value)}
        className="px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 w-24"
      />
      <button
        onClick={() =>
          onChange({ q: "", role: "", status: "", minExp: "", maxExp: "" })
        }
        className="ml-auto px-3 py-2 rounded-xl border"
      >
        Reset
      </button>
    </div>
  );
}
