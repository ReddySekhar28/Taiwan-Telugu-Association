import React, { useEffect, useState } from "react";
import {
  Plus,
  X,
  Users,
  Award,
  CalendarDays,
  Pencil,
  Trash2,
  Save,
  ChevronDown,
  Sparkles,
  Image as ImageIcon,
} from "lucide-react";
import "./FoundersJourney.css";

const STORAGE_KEY = "tta_founders_journey_v1";

const starterEntries = [
  {
    id: "tta-placeholder-2024",
    type: "milestone",
    year: "2024",
    name: "Taiwan Telugu Association",
    title: "A New Chapter Begins",
    category: "Association milestone",
    description:
      "Replace this sample entry with the association's verified founding story and details.",
    image: "",
  },
  {
    id: "tta-placeholder-team",
    type: "founder",
    year: "2024",
    name: "Founding Team",
    title: "The People Behind the Beginning",
    category: "Founding team",
    description:
      "Add the names, roles and contributions of the founding members here.",
    image: "",
  },
];

const emptyForm = {
  type: "milestone",
  year: new Date().getFullYear().toString(),
  name: "",
  title: "",
  category: "",
  description: "",
  image: "",
};

export default function FoundersJourney() {
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : starterEntries;
    } catch {
      return starterEntries;
    }
  });

  const [filter, setFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const sortedEntries = [...entries].sort(
    (a, b) => Number(b.year) - Number(a.year)
  );

  const visibleEntries = sortedEntries.filter((entry) => {
    if (filter === "all") return true;
    return entry.type === filter;
  });

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const openEditForm = (entry) => {
    setEditingId(entry.id);
    setForm({
      type: entry.type || "milestone",
      year: entry.year || "",
      name: entry.name || "",
      title: entry.title || "",
      category: entry.category || "",
      description: entry.description || "",
      image: entry.image || "",
    });
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const entry = {
      ...form,
      id: editingId || `tta-${Date.now()}`,
      year: String(form.year).trim(),
    };

    if (editingId) {
      setEntries((previous) =>
        previous.map((item) => (item.id === editingId ? entry : item))
      );
    } else {
      setEntries((previous) => [...previous, entry]);
    }

    closeForm();
  };

  const deleteEntry = (id) => {
    if (!window.confirm("Are you sure you want to delete this update?")) {
      return;
    }
    setEntries((previous) => previous.filter((entry) => entry.id !== id));
  };

  return (
    <section className="tta-journey-section" id="founders-journey">
      <div className="tta-journey-container">
        <div className="tta-journey-heading">
          <span className="tta-journey-eyebrow">
            <Sparkles size={16} /> OUR PEOPLE • OUR LEGACY
          </span>

          <h2>
            The People Behind
            <span> Our Journey</span>
          </h2>

          <p>
            Celebrating the founders, members, alumni and milestones that
            continue to shape the Taiwan Telugu community.
          </p>
        </div>

        <div className="tta-journey-toolbar">
          <div className="tta-journey-filters">
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
              type="button"
            >
              All Stories
            </button>

            <button
              className={filter === "founder" ? "active" : ""}
              onClick={() => setFilter("founder")}
              type="button"
            >
              <Users size={15} /> Founders & Alumni
            </button>

            <button
              className={filter === "milestone" ? "active" : ""}
              onClick={() => setFilter("milestone")}
              type="button"
            >
              <Award size={15} /> Achievements
            </button>
          </div>

          <button
            className="tta-journey-add"
            onClick={openAddForm}
            type="button"
          >
            <Plus size={18} /> Add an Update
          </button>
        </div>

        {visibleEntries.length === 0 ? (
          <div className="tta-journey-empty">
            <CalendarDays size={36} />
            <h3>No stories added yet</h3>
            <p>Add a founder, alumnus or association milestone.</p>
          </div>
        ) : (
          <div className="tta-journey-grid">
            {visibleEntries.map((entry) => (
              <article className="tta-journey-card" key={entry.id}>
                <div className="tta-journey-card-image">
                  {entry.image ? (
                    <img src={entry.image} alt={entry.title} />
                  ) : (
                    <div className="tta-journey-image-placeholder">
                      {entry.type === "founder" ? (
                        <Users size={42} />
                      ) : (
                        <Award size={42} />
                      )}
                      <span>TAIWAN TELUGU ASSOCIATION</span>
                    </div>
                  )}

                  <span className="tta-journey-year">{entry.year}</span>
                </div>

                <div className="tta-journey-card-content">
                  <span className="tta-journey-category">
                    {entry.type === "founder" ? "PEOPLE & LEGACY" : "MILESTONE"}
                  </span>

                  <h3>{entry.title}</h3>

                  <h4>{entry.name}</h4>

                  {entry.category && (
                    <span className="tta-journey-role">{entry.category}</span>
                  )}

                  <p>{entry.description}</p>

                  <div className="tta-journey-card-actions">
                    <button
                      type="button"
                      onClick={() => openEditForm(entry)}
                      aria-label="Edit update"
                    >
                      <Pencil size={15} /> Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteEntry(entry.id)}
                      aria-label="Delete update"
                    >
                      <Trash2 size={15} /> Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="tta-journey-footer">
          <span>ROOTED IN CULTURE. UNITED IN COMMUNITY.</span>
        </div>
      </div>

      {isFormOpen && (
        <div
          className="tta-journey-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeForm();
          }}
        >
          <div
            className="tta-journey-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tta-journey-modal-title"
          >
            <div className="tta-journey-modal-header">
              <div>
                <span>COMMUNITY ARCHIVE</span>
                <h3 id="tta-journey-modal-title">
                  {editingId ? "Edit Story" : "Add a New Story"}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeForm}
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>
                Story type
                <select name="type" value={form.type} onChange={handleChange}>
                  <option value="milestone">Achievement / Milestone</option>
                  <option value="founder">Founder / Alumni</option>
                </select>
              </label>

              <div className="tta-journey-form-row">
                <label>
                  Year
                  <input
                    name="year"
                    type="number"
                    min="1900"
                    max="2100"
                    value={form.year}
                    onChange={handleChange}
                    required
                  />
                </label>

                <label>
                  Name / Team
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Person or team name"
                    required
                  />
                </label>
              </div>

              <label>
                Heading
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Story or achievement title"
                  required
                />
              </label>

              <label>
                Role / Category
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="e.g. President, Cultural Event, Award"
                />
              </label>

              <label>
                Description
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Write the story or achievement..."
                  rows="4"
                  required
                />
              </label>

              <label>
                <span>
                  <ImageIcon size={15} /> Image URL (optional)
                </span>
                <input
                  name="image"
                  type="url"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="https://..."
                />
              </label>

              <div className="tta-journey-modal-actions">
                <button
                  type="button"
                  className="tta-journey-cancel"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="tta-journey-save">
                  <Save size={17} />
                  {editingId ? "Save Changes" : "Publish Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
