import { useThemeStore } from "../store/useThemeStore";

export default function VaultLayout({ sidebar, topbar, children }) {
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <div className="min-h-screen w-full bg-surface-app text-ink-primary flex">
      <aside className="w-sidebar shrink-0 bg-surface-sidebar border-r border-border-subtle flex flex-col">
        {sidebar}
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-topbar shrink-0 bg-surface-sidebar border-b border-border-subtle px-modal-p flex items-center justify-between gap-field-gap">
          {topbar}
          <button
            type="button"
            onClick={toggleTheme}
            className="px-card-p py-2 rounded-md bg-action-secondary text-action-secondary-ink border border-border-subtle text-xs font-medium hover:bg-surface-hover transition-colors"
          >
            Theme
          </button>
        </header>

        <main className="flex-1 p-modal-p">{children}</main>
      </div>
    </div>
  );
}
