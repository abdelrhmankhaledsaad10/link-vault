import VaultLayout from "../layouts/VaultLayout";

export default function VaultPage() {
  return (
    <VaultLayout
      sidebar={
        <div className="p-card-p space-y-field-gap">
          <p className="text-base font-semibold text-ink-primary">LinkVault</p>
          <p className="text-micro uppercase tracking-wider text-ink-muted">
            Smart Views
          </p>
        </div>
      }
      topbar={
        <div className="flex-1">
          <p className="text-sm text-ink-muted">
            Search titles, URLs, notes...
          </p>
        </div>
      }
    >
      <div className="space-y-grid-gap">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-ink-primary">
              All Bookmarks
            </h1>
            <p className="text-xs text-ink-muted">7 bookmarks</p>
          </div>
          <button
            type="button"
            className="px-card-p py-2 rounded-md bg-action-primary text-action-primary-ink text-sm font-medium hover:bg-action-primary-hover transition-colors"
          >
            + Add Link
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-grid-gap">
          <article className="bg-surface-card border border-border-subtle rounded-card p-card-p shadow-card">
            <h2 className="text-base font-semibold text-ink-primary">
              React — The Library for Web and Native User Interfaces
            </h2>
            <p className="text-xs text-ink-muted mt-1">
              react.dev · Frontend &amp; React
            </p>
          </article>
        </div>
      </div>
    </VaultLayout>
  );
}
