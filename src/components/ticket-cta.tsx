import Link from "next/link";
export function TicketCta() {
  return <section className="ticket-cta" aria-label="Покупка билетов">
    <div className="ticket-cta-copy">
      <h2>Уже выбрали, что посмотреть?</h2>
      <p>Посмотрите доступные даты и спланируйте посещение.</p>
    </div>
    <Link className="button" href="https://www.kassir.ru/" target="_blank" rel="noreferrer">Купить билеты</Link>
  </section>;
}
