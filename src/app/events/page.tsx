import { TicketCta } from "@/components/ticket-cta";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { events } from "@/data/events";
import { SearchFilter } from "@/components/search-filter";
export default function EventsPage() {
 return <main className="container"><Breadcrumbs items={[{ label: "Мероприятия" }]} /><header className="page-intro"><div className="eyebrow">Русский музей фотографии</div><h1>Мероприятия</h1><p>Лекции, встречи, мастер-классы, фестивали и конкурсы.</p></header>
 <SearchFilter items={events} categories={["Лекции и встречи","Мастер-классы","Фестивали и конкурсы"]} hrefPrefix="/events"/><TicketCta/></main>;
}