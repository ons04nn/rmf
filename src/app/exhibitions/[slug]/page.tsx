import { assetPath } from "@/lib/asset-path";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { exhibitions } from "@/data/exhibitions";
import { notFound } from "next/navigation";
import Link from "next/link";
export function generateStaticParams(){return exhibitions.map(e=>({slug:e.slug}));}
export default async function ExhibitionPage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const e=exhibitions.find(x=>x.slug===slug); if(!e) notFound();
 return <main className="container"><Breadcrumbs items={[{ label: "Выставки", href: "/exhibitions" }]} /><header className="page-intro"><div className="eyebrow">Русский музей фотографии</div><h1>{e.title}</h1><p>{e.description}</p></header><div className="detail-image"><img src={assetPath(e.image)} alt={e.title} /></div><section className="section"><p className="eyebrow">{e.author}</p><h2>О выставке</h2><p>{e.description}</p><p>Даты проведения: {e.startDate} — {e.endDate}</p><Link className="button" href={e.ticketUrl||"https://www.kassir.ru/"} target="_blank">Купить билет</Link></section></main>;
}