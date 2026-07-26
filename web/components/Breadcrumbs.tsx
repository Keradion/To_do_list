import Link from 'next/link';
import { JsonLd } from '@/components/schema/JsonLd';
import { breadcrumbSchema } from '@/components/schema/schemas';

export type Crumb = { name: string; url: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol className="breadcrumbs__list">
          {items.map((it, i) => {
            const last = i === items.length - 1;
            return (
              <li key={it.url} className="breadcrumbs__item">
                {last ? (
                  <span aria-current="page">{it.name}</span>
                ) : (
                  <>
                    <Link href={it.url}>{it.name}</Link>
                    <span className="breadcrumbs__sep" aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  );
}
