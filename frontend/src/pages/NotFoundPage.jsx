import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button.jsx';

export function NotFoundPage() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="rounded-full border border-[#29364F] bg-[#151D30] px-3 py-1 text-xs font-semibold text-[#5BE2F5]">
        404
      </span>
      <h1 className="mt-4 font-display text-3xl font-bold text-[#F5F7FC]">Page not found</h1>
      <p className="mt-2 text-sm text-[#9BA8BD]">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-6 flex gap-3">
        <Link to="/">
          <Button variant="secondary" size="md">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Button>
        </Link>
        <Link to="/app/write">
          <Button variant="primary" size="md">
            Open Workspace
          </Button>
        </Link>
      </div>
    </main>
  );
}
