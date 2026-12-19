import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="p-6">
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="mt-2 text-text-muted">This page does not exist.</p>
      <Link to="/" className="mt-4 inline-block text-brand hover:text-brand-strong">
        Go to the home page
      </Link>
    </section>
  );
}
