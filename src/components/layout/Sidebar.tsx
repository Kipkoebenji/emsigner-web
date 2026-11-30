import { NavigationLinks, type NavigationItem } from "./NavigationLinks";

type SidebarProps = {
  items: NavigationItem[];
  pathname: string;
};

export function Sidebar({ items, pathname }: SidebarProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-border bg-background lg:block">
      <div className="flex h-full flex-col px-4 py-6">
        <p className="px-3 text-lg font-semibold tracking-tight">
          KTDA Emsigner
        </p>
        <div className="mt-8">
          <NavigationLinks items={items} pathname={pathname} />
        </div>
      </div>
    </aside>
  );
}
