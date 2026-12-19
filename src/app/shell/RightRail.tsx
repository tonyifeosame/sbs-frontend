import { Card } from '../../components/ui/Card';

/** Right rail (legacy RightSidebar pattern). Phase 0: an empty "coming soon" card, no mock data. */
export function RightRail() {
  return (
    <aside aria-label="Sidebar" className="sticky top-0 h-screen w-rail shrink-0 p-4">
      <Card>
        <h2 className="text-lg font-semibold">Coming soon</h2>
        <p className="mt-1 text-sm text-text-muted">This space will show more as SureBetSlips is rebuilt.</p>
      </Card>
    </aside>
  );
}
