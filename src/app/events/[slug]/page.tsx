import { assetPath } from "@/lib/asset-path";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { events } from "@/data/events";
import { notFound } from "next/navigation";
import Link from "next/link";
export function generateStaticParams(){return events.map(e=>({slug:e.slug}));}
export default async function EventPage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const e=events.find(x=>x.slug===slug); if(!e) notFound();
 return <main className="container"><Breadcrumbs items={[{ label: "Мероприятия", href: "/events" }]} /><header className="page-intro"><div className="eyebrow">Русский музей фотографии</div><h1>{e.title}</h1><p>{e.description}</p></header><div className="detail-image"><img src={assetPath(e.image)} alt={e.title} /></div><section className="section"><p className="eyebrow">{e.category} · {e.date}</p><h2>Что вас ждёт</h2><p>{e.description}</p></section></main>;
}