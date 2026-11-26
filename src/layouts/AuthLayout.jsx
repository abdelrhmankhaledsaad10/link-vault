export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen w-full bg-auth-canvas text-ink-primary flex flex-col items-center justify-center p-modal-p">
      <div className="w-full max-w-auth-max">{children}</div>
    </div>
  );
}
