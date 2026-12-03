export default function AuthButton({ children, type = "submit", onClick }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="w-full rounded-lg bg-action-primary text-action-primary-ink hover:bg-action-primary-hover py-2.5 px-4 text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
    >
      {children}
    </button>
  );
}
