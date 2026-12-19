import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Spinner } from '../../components/ui/Spinner';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { CHECK_NAMES, useReadiness, type CheckName } from './useReadiness';

const CHECK_LABELS: Record<CheckName, string> = {
  database: 'Database',
  redis: 'Redis',
  objectstore: 'Object storage',
};

/**
 * `/status`: the only working feature in Phase 0 (v3 Rd 0 demo). Renders an
 * allowlist of fields only (FG-8): overall status, check names and states,
 * version and commit. Never credentials, DSNs, hostnames or user data.
 */
export function SystemStatusPage() {
  const { data, error, isPending, isFetching, refetch, dataUpdatedAt } = useReadiness();

  return (
    <section className="space-y-4 p-6" aria-labelledby="status-heading">
      <div className="flex items-center justify-between gap-4">
        <h1 id="status-heading" className="text-2xl font-bold">
          System status
        </h1>
        <Button variant="secondary" onClick={() => void refetch()} disabled={isFetching}>
          Refresh
        </Button>
      </div>

      {isPending && <Spinner label="Checking the API" />}

      {error && (
        <Card>
          <p role="alert" className="text-status-lost">
            {error.userMessage}
          </p>
        </Card>
      )}

      {data && (
        <Card>
          <p className="text-lg">
            Overall: <strong data-testid="overall">{data.ready ? 'Ready' : 'Not ready'}</strong>
          </p>
          {!data.ready && data.notReadyTitle && <p className="mt-1 text-text-muted">{data.notReadyTitle}</p>}
          {data.checks && (
            <table className="mt-4 w-full text-left">
              <caption className="sr-only">Dependency checks</caption>
              <thead>
                <tr className="text-sm text-text-muted">
                  <th scope="col" className="py-1 font-medium">
                    Check
                  </th>
                  <th scope="col" className="py-1 font-medium">
                    State
                  </th>
                </tr>
              </thead>
              <tbody>
                {CHECK_NAMES.map((name) => (
                  <tr key={name} className="border-t border-border">
                    <th scope="row" className="py-2 font-normal">
                      {CHECK_LABELS[name]}
                    </th>
                    <td className="py-2">
                      <StatusBadge state={data.checks?.[name] ?? 'fail'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-text-muted">
            <dt>API version</dt>
            <dd>{data.version ?? 'unknown'}</dd>
            <dt>Commit</dt>
            <dd>{data.commit ?? 'unknown'}</dd>
          </dl>
        </Card>
      )}

      {dataUpdatedAt > 0 && (
        <p className="text-sm text-text-muted">
          Last checked: {new Date(dataUpdatedAt).toLocaleTimeString()}
        </p>
      )}
    </section>
  );
}
