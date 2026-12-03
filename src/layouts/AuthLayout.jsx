import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-auth-canvas text-ink-primary flex flex-col items-center justify-center px-4 py-10">
      <Outlet />
    </div>
  );
}
