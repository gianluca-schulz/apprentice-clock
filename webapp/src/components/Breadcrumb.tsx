import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  // The last item is the page you are on, so it has no link.
  href?: string;
};

// A breadcrumb: the path from the list down to the current page, for example "Reports / Edit report".
// It shows where you are and gives a way back. The last item is marked as the current page.
export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-muted-foreground">
                /
              </span>
            )}
            {item.href ? (
              <Link
                href={item.href}
                className="rounded-lg text-muted-foreground underline underline-offset-4 hover:text-text focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-focus"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
