import Link from "next/link";
type Crumb = { label: string; href?: string };
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return <nav className="breadcrumbs" aria-label="Хлебные крошки">
    <Link href="/">Главная</Link>
    {items.map((item, index) => <span className="breadcrumb-part" key={`${item.label}-${index}`}>
      <span className="breadcrumb-separator" aria-hidden="true">/</span>
      {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
    </span>)}
  </nav>;
}
