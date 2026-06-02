const roleIcons = {
  Patient: (
    <svg
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  ),
  Doctor: (
    <svg
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2z" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      <path d="M17 13v4M15 15h4" />
    </svg>
  ),
  Admin: (
    <svg
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  ),
};

const RoleCard = ({ role, selected, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(role)}
      style={{
        border: selected ? "1.5px solid #7C3AED" : "0.5px solid #d1d5db",
        borderRadius: "10px",
        padding: "14px 8px",
        textAlign: "center",
        cursor: "pointer",
        background: selected ? "rgba(124,58,237,0.07)" : "transparent",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        transition: "all 0.2s",
        width: "100%",
      }}
    >
      <span style={{ color: selected ? "#7C3AED" : "#9ca3af" }}>
        {roleIcons[role]}
      </span>
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "12px",
          fontWeight: selected ? "500" : "400",
          color: selected ? "#5B21B6" : "#6b7280",
        }}
      >
        {role}
      </span>
    </button>
  );
};

export default RoleCard;
