import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/schema/JsonLd';
import { articleSchema } from '@/components/schema/schemas';
import type { BlogPost } from '@/content/blog/registry';
import { localePath, type Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/site';

export function BlogPostView({
  locale,
  post,
}: {
  locale: Locale;
  post: BlogPost;
}) {
  const path = `/blog/${post.slug}`;
  const crumbs = [
    { name: 'Home', url: localePath(locale, '/') },
    { name: 'Blog', url: localePath(locale, '/blog') },
    { name: post.title, url: localePath(locale, path) },
  ];

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.description,
          urlPath: path,
          locale,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
        })}
      />
      <Breadcrumbs items={crumbs} />
      <main className="blog">
        <article className="blog__inner">
          <p className="blog__eyebrow">{post.eyebrow}</p>
          <h1 className="blog__title">{post.title}</h1>
          <p className="blog__meta">
            <time dateTime={post.datePublished}>{post.datePublished}</time>
            {post.dateModified ? (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Updated <time dateTime={post.dateModified}>{post.dateModified}</time>
                </span>
              </>
            ) : null}
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
          </p>
          {post.sourceLink ? (
            <p>
              <a
                href={post.sourceLink.href}
                className="btn btn--teal"
                target="_blank"
                rel="noopener noreferrer"
              >
                {post.sourceLink.label}
              </a>
            </p>
          ) : null}
          <div className="blog__body">
            <p>{post.intro}</p>
            {post.sections.map((section, i) => (
              <section key={i}>
                {section.heading ? <h2>{section.heading}</h2> : null}
                {section.paragraphs?.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {section.list ? (
                  section.listOrdered ? (
                    <ol>
                      {section.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ol>
                  ) : (
                    <ul>
                      {section.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )
                ) : null}
                {section.table ? (
                  <div className="table-scroll">
                    <table>
                      <thead>
                        <tr>
                          {section.table.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {section.quote ? <blockquote>{section.quote}</blockquote> : null}
                {section.callout ? <p className="landing__callout">{section.callout}</p> : null}
              </section>
            ))}
          </div>

          <aside className="blog__cta-card">
            <h2>{post.ctaCard.title}</h2>
            <p>{post.ctaCard.text}</p>
            <div className="landing__cta-card-actions">
              <a
                href={siteConfig.telegram}
                className="btn btn--teal"
                target="_blank"
                rel="noopener noreferrer"
              >
                {post.ctaCard.primary}
              </a>
              <a
                href={siteConfig.telegram}
                className="btn btn--outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {post.ctaCard.secondary}
              </a>
            </div>
          </aside>

          {post.related.length > 0 ? (
            <section className="landing__related">
              <h2>Keep reading</h2>
              <ul className="landing__related-list">
                {post.related.map((r) => {
                  if (r.href) {
                    return (
                      <li key={r.href}>
                        <a href={r.href} target="_blank" rel="noopener noreferrer">
                          {r.label}
                        </a>
                      </li>
                    );
                  }

                  return r.path ? (
                    <li key={r.path}>
                      <Link href={localePath(locale, r.path)}>{r.label}</Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </section>
          ) : null}
        </article>
      </main>
    </>
  );
}
