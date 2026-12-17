import { TicketCta } from "@/components/ticket-cta";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { exhibitions } from "@/data/exhibitions";
import { SearchFilter } from "@/components/search-filter";
export default function ExhibitionsPage() {
 const items=exhibitions.map(e=>({...e,category:e.category==="museum"?"В музее":e.category==="visiting"?"Выездные":"Онлайн"}));
 return <main className="container"><Breadcrumbs items={[{ label: "Выставки" }]} /><header className="page-intro"><div className="eyebrow">Русский музей фотографии</div><h1>Выставки</h1><p>Текущие и прошедшие выставочные проекты музея.</p></header>
 <SearchFilter items={items} categories={["В музее","Выездные","Онлайн"]} hrefPrefix="/exhibitions"/><TicketCta/></main>;
}