export default function Avatar({ src, name, online = false, size = "md" }) {
  return (
    <div className={`avatar-wrap avatar-${size}`}>
      <img src={src} alt={name} onError={(e) => {
        e.currentTarget.style.display = "none";
        e.currentTarget.nextSibling.style.display = "grid";
      }} />
      <span className="avatar-fallback">{name?.slice(0, 1)}</span>
      {online && <i className="online-dot" />}
    </div>
  );
}