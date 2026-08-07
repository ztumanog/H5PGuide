export default function SideNavigation({ pages, activePage, onChange }) {
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <nav style={{ display: "grid", gap: 10 }}>
        {pages.map((page) => (
          <button
            key={page.id}
            onClick={() => onChange(page.id)}
            style={{
              width: "100%",
              textAlign: "left",
              padding: "14px 16px",
              borderRadius: 16,
              border: activePage === page.id ? "1px solid #E5E7EB" : "1px solid transparent",
              background: activePage === page.id ? "#FFF1EF" : "white",
              color: activePage === page.id ? "#FF4030" : "#111827",
              fontWeight: activePage === page.id ? 700 : 600,
              borderLeft: activePage === page.id ? "4px solid #FF4030" : "4px solid transparent",
              cursor: "pointer"
            }}
          >
            {page.title}
          </button>
        ))}
      </nav>
    </div>
  );
}
