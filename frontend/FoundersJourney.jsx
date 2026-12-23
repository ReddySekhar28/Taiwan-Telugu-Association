
import React, { useEffect, useState } from "react";
import "./FoundersJourney.css";

const STORAGE_KEY = "tta_founders_journey_v1";

const starterData = [
  {
    id: 1,
    type: "founder",
    year: "2024",
    title: "TTA Founding Team",
    name: "Add Founders' Names",
    role: "Founding Members",
    description:
      "The people who helped establish the Taiwan Telugu Association and bring the Telugu community together.",
    image: "",
  },
  {
    id: 2,
    type: "milestone",
    year: "2024",
    title: "The Beginning of TTA",
    name: "Taiwan Telugu Association",
    role: "Community Milestone",
    description:
      "Add details about the first gathering, activities and achievements of the association.",
    image: "",
  },
];

function FoundersJourney() {
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : starterData;
    } catch {
      return starterData;
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");

  const emptyForm = {
    type: "milestone",
    year: new Date().getFullYear().toString(),
    title: "",
    name: "",
    role: "",
    description: "",
    image: "",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (entry) => {
    setEditingId(entry.id);
    setForm({
      type: entry.type,
      year: entry.year,
      title: entry.title,
      name: entry.name,
      role: entry.role,
      description: entry.description,
      image: entry.image || "",
    });
    setShowForm(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.year || !form.title.trim() || !form.description.trim()) {
      alert("Please enter the year, title and description.");
      return;
    }

    if (editingId !== null) {
      setEntries((previous) =>
        previous.map((entry) =>
          entry.id === editingId ? { ...form, id: editingId } : entry
        )
      );
    } else {
      setEntries((previous) => [
        { ...form, id: Date.now() },
        ...previous,
      ]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const deleteEntry = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this entry?"
    );

    if (confirmed) {
      setEntries((previous) => previous.filter((entry) => entry.id !== id));
    }
  };

  const visibleEntries = entries
    .filter((entry) => filter === "all" || entry.type === filter)
    .sort((a, b) => Number(b.year) - Number(a.year));

  return (
    <section className="tta-journey-section" id="founders-journey">
      <div className="tta-journey-container">
        <div className="tta-journey-heading">
          <span className="tta-journey-eyebrow">
            OUR PEOPLE • OUR MEMORIES • OUR LEGACY
          </span>

          <h2>
            The People Behind <span>Our Journey</span>
          </h2>

          <p>
            Celebrating the founders, alumni and community members who have
            helped preserve Telugu culture and build our community in Taiwan.
          </p>
        </div>

        <div className="tta-journey-toolbar">
          <div className="tta-journey-filters">
            <button
              className={filter === "all" ? "active" : ""}
              onClick={() => setFilter("all")}
            >
              All
            </button>

            <button
              className={filter === "founder" ? "active" : ""}
              onClick={() => setFilter("founder")}
            >
              Founders & Alumni
            </button>

            <button
              className={filter === "milestone" ? "active" : ""}
              onClick={() => setFilter("milestone")}
            >
              Our Achievements
            </button>
          </div>

          <button className="tta-add-update" onClick={openAddForm}>
            <span>＋</span> Add New Update
          </button>
        </div>

        {showForm && (
          <div className="tta-form-overlay">
            <form className="tta-update-form" onSubmit={handleSubmit}>
              <div className="tta-form-heading">
                <div>
                  <span className="tta-journey-eyebrow">
                    TAIWAN TELUGU ASSOCIATION
                  </span>
                  <h3>{editingId ? "Edit Information" : "Add New Information"}</h3>
                </div>

                <button
                  type="button"
                  className="tta-close-form"
                  onClick={() => setShowForm(false)}
                  aria-label="Close form"
                >
                  ×
                </button>
              </div>

              <label>What would you like to add?</label>
              <select name="type" value={form.type} onChange={updateField}>
                <option value="milestone">Yearly Activity / Achievement</option>
                <option value="founder">Founder / Alumni</option>
              </select>

              <div className="tta-form-grid">
                <div>
                  <label>Year *</label>
                  <input
                    name="year"
                    type="number"
                    min="1900"
                    max="2100"
                    value={form.year}
                    onChange={updateField}
                    placeholder="2026"
                    required
                  />
                </div>

                <div>
                  <label>
                    {form.type === "founder" ? "Name" : "Organization / Team"}
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Enter name"
                  />
                </div>
              </div>

              <label>
                {form.type === "founder" ? "Role / Position" : "Category"}
              </label>
              <input
                name="role"
                value={form.role}
                onChange={updateField}
                placeholder={
                  form.type === "founder"
                    ? "Founder, President, Alumni..."
                    : "Cultural Event, Festival, Community Service..."
                }
              />

              <label>
                {form.type === "founder" ? "Name / Contribution Title *" : "Activity Title *"}
              </label>
              <input
                name="title"
                value={form.title}
                onChange={updateField}
                placeholder={
                  form.type === "founder"
                    ? "Enter person's name or contribution"
                    : "What did TTA organize or achieve?"
                }
                required
              />

              <label>Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={updateField}
                placeholder="Tell us what happened, who contributed and why it was special..."
                rows="5"
                required
              />

              <label>Photo URL (optional)</label>
              <input
                name="image"
                type="url"
                value={form.image}
                onChange={updateField}
                placeholder="https://example.com/photo.jpg"
              />

              <div className="tta-form-actions">
                <button
                  type="button"
                  className="tta-cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="tta-save-button">
                  {editingId ? "Save Changes" : "Publish Update"}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="tta-journey-timeline">
          {visibleEntries.length === 0 ? (
            <div className="tta-empty-state">
              <span>✦</span>
              <h3>Our next chapter starts here</h3>
              <p>Add your first founder, alumni member or achievement.</p>
            </div>
          ) : (
            visibleEntries.map((entry) => (
              <article className="tta-journey-card" key={entry.id}>
                <div className="tta-journey-year">
                  <span>{entry.year}</span>
                  <i />
                </div>

                <div className="tta-journey-card-content">
                  {entry.image ? (
                    <img
                      className="tta-journey-photo"
                      src={entry.image}
                      alt={entry.title}
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="tta-journey-photo-placeholder">
                      {entry.type === "founder" ? "✦" : "✺"}
                    </div>
                  )}

                  <div className="tta-journey-card-details">
                    <span className="tta-entry-category">
                      {entry.type === "founder"
                        ? "FOUNDERS & ALUMNI"
                        : "OUR ACHIEVEMENTS"}
                    </span>

                    <h3>{entry.title}</h3>

                    {entry.name && <h4>{entry.name}</h4>}

                    {entry.role && <span className="tta-entry-role">{entry.role}</span>}

                    <p>{entry.description}</p>

                    <div className="tta-entry-actions">
                      <button onClick={() => openEditForm(entry)}>Edit</button>
                      <button
                        className="tta-delete-button"
                        onClick={() => deleteEntry(entry.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="tta-journey-footer">
          <span>✺</span>
          <p>
            Our roots are in Telugu culture. Our journey continues together in
            Taiwan.
          </p>
          <span>✺</span>
        </div>
      </div>
    </section>
  );
}

export default FoundersJourney;
