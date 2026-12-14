import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';

interface Tool { name: string; path: string; sub: string; subName: string }
interface Sub { id: string; name: string; about: string; path: string; count: number }

export default function ToolSearch({ tools, subs }: { tools: Tool[]; subs: Sub[] }) {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const hits = useMemo(
    () => (query ? tools.filter((t) => `${t.name} ${t.subName} ${t.path}`.toLowerCase().includes(query)) : []),
    [query, tools],
  );
  const shownSubs = query ? subs.filter((s) => hits.some((h) => h.sub === s.id)) : subs;
  return (
    <div>
      <label htmlFor="tool-search" className="sr-only">Search tools</label>
      <div className="relative">
        <Search aria-hidden="true" className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
        <input
          id="tool-search"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={`Search ${tools.length} tools`}
          className="h-12 w-full rounded-lg border bg-background pl-11 pr-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
      <p className="mt-2 text-sm text-muted-foreground" role="status" aria-live="polite">
        {query ? `${hits.length} tool${hits.length === 1 ? '' : 's'} found` : `${tools.length} tools in ${subs.length} groups`}
      </p>
      {query ? (
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {hits.map((t) => (
            <li key={t.path}>
              <a href={t.path} className="block rounded-lg border p-3 hover:bg-muted">
                <span className="font-medium">{t.name}</span>
                <span className="block text-sm text-muted-foreground">{t.subName}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      {!query || shownSubs.length ? (
        <>
          <h2 className="mt-8 text-2xl font-semibold">{query ? 'Matching groups' : 'All groups'}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shownSubs.map((s) => (
              <li key={s.id} className="rounded-lg border p-4">
                <h3 className="text-xl font-semibold"><a className="underline-offset-4 hover:underline" href={s.path}>{s.name}</a></h3>
                <p className="text-muted-foreground">{s.about}</p>
                <p className="mt-2 text-sm">{s.count} tools</p>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
