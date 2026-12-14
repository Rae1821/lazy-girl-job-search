import { getRecentSearches } from '@/actions/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search } from 'lucide-react';
import Link from 'next/link';

function formatSearchDate(date: Date) {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

export default async function RecentSearches() {
  const searches = await getRecentSearches(5);

  return (
    <Card className="mx-4 lg:mx-6">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-base font-medium">Recent Searches</CardTitle>
        <Search className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {searches.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No recent searches yet.{' '}
            <Link
              href="/job-search"
              className="text-teal-400 hover:underline font-medium"
            >
              Start searching
            </Link>
          </p>
        ) : (
          <ul className="space-y-2">
            {searches.map((search) => (
              <li key={search.id}>
                <Link
                  href={`/job-search?query=${encodeURIComponent(search.query)}`}
                  className="flex items-center justify-between gap-4 rounded-md border px-3 py-2 text-sm transition-colors hover:bg-muted/50"
                >
                  <span className="truncate font-medium">{search.query}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatSearchDate(search.updatedAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
