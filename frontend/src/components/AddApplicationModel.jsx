import { useState } from "react";
import { createApplication } from "../api";

export default function AddApplicationModal({ open, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: "",
    role: "",
    experienceYears: "",
    resumeUrl: "",
    status: "Applied",
  });
  const set = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));
  const save = async () => {
    const payload = { ...form, experienceYears: Number(form.experienceYears) };
    await createApplication(payload);
    onSaved();
    onClose();
    setForm({
      name: "",
      role: "",
      experienceYears: "",
      resumeUrl: "",
      status: "Applied",
    });
  };
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/30 grid place-items-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl p-4 space-y-3">
        <div className="text-lg font-semibold">Add Application</div>
        <input
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
          placeholder="Candidate name"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
        />
        <input
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
          placeholder="Role"
          value={form.role}
          onChange={(e) => set("role", e.target.value)}
        />
        <input
          type="number"
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
          placeholder="Years of experience"
          value={form.experienceYears}
          onChange={(e) => set("experienceYears", e.target.value)}
        />
        <input
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
          placeholder="Resume URL"
          value={form.resumeUrl}
          onChange={(e) => set("resumeUrl", e.target.value)}
        />
        <select
          className="w-full px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800"
          value={form.status}
          onChange={(e) => set("status", e.target.value)}
        >
          {["Applied", "Interview", "Offer", "Rejected"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} className="px-3 py-2 rounded-xl border">
            Cancel
          </button>
          <button
            onClick={save}
            className="px-3 py-2 rounded-xl bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
