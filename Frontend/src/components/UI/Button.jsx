export default function Button({ children, onClick, variant = "primary", className = "" }) {
  const base =
    "px-4 py-2 rounded-lg font-semibold transition-all duration-200 " +
    className;

  const styles = {
    primary: base + " bg-blue-600 text-white hover:bg-blue-700",
    outline: base + " border border-blue-600 text-blue-600 hover:bg-blue-50",
    ghost: base + " text-blue-600 hover:bg-blue-100",
  };

  return (
    <button onClick={onClick} className={styles[variant]}>
      {children}
    </button>
  );
}
