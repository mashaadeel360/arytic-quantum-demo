export default function Card({ children, className = "" }) {
  return (
    <div
      className={
        "bg-white rounded-xl shadow-md p-5 border border-slate-200 " + className
      }
    >
      {children}
    </div>
  );
}
