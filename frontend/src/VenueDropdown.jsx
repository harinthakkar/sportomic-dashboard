import { useState } from "react";

export default function VenueDropdown({ venues, selected, setSelected }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = venues.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          padding: "8px 12px",
          border: "1px solid #d1d5db",
          borderRadius: 6,
          background: "white",
          minWidth: 220,
          textAlign: "left"
        }}
      >
        {selected}
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            background: "white",
            border: "1px solid #d1d5db",
            borderRadius: 6,
            width: "100%",
            zIndex: 10
          }}
        >
          <input
            placeholder="Search venue"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: 8,
              border: "none",
              borderBottom: "1px solid #eee"
            }}
          />

          {filtered.map(v => (
            <div
              key={v.venue_id}
              onClick={() => {
                setSelected(v.name);
                setOpen(false);
                setSearch("");
              }}
              style={{
                padding: 8,
                cursor: "pointer"
              }}
            >
              {v.name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
