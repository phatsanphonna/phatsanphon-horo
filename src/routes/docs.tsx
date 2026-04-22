import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/docs')({
  component: DocsLayout,
})

type DocLinkItem = {
  title: string;
  href: string;
  badge?: string;
};

type DocLinkSection = {
  title: string;
  items: DocLinkItem[];
};

const docsLinks: DocLinkSection[] = [
  {
    title: 'Overview',
    items: [
      { title: 'Introduction', href: '/docs' },
      { title: 'Authentication', href: '/docs/authentication' },
      { title: 'Usage Quota', href: '/docs/usage-quota' },
    ],
  },
  {
    title: 'APIs',
    items: [
      { title: 'Thai Lunar Calendar', href: '/docs/lunar-api', badge: 'Auth' },
    ],
  },
]

function DocsLayout() {
  return (
    <div className="flex flex-col md:flex-row md:items-start gap-6 lg:gap-10 w-full relative">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 shrink-0 md:sticky md:top-24 md:h-[calc(100vh-6rem)] overflow-y-auto pr-6 py-6 hidden md:block">
        <nav className="flex flex-col gap-6">
          {docsLinks.map((section, i) => (
            <div key={i} className="flex flex-col gap-2">
              <h4 className="font-semibold text-sm tracking-tight">{section.title}</h4>
              <div className="flex flex-col gap-1">
                {section.items.map((item, j) => (
                  <Link
                    key={j}
                    to={item.href}
                    className="text-sm px-3 py-1.5 rounded-md transition-colors outline-none flex items-center justify-between gap-2"
                    activeProps={{ className: "bg-muted font-medium text-primary" }}
                    inactiveProps={{ className: "text-muted-foreground hover:bg-muted hover:text-primary focus-visible:bg-muted" }}
                    activeOptions={{ exact: item.href === '/docs' }}
                  >
                    <span className="truncate">{item.title}</span>
                    {item.badge && (
                      <span className="shrink-0 rounded-md border bg-background/50 px-1.5 py-0.5 text-[10px] font-medium leading-none text-muted-foreground">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 py-6 overflow-hidden">
        <Outlet />
      </main>
    </div >
  )
}
