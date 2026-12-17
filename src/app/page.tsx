import { assetPath } from "@/lib/asset-path";
import Link from "next/link";
import React from "react";
import { exhibitions } from "@/data/exhibitions";
const homeExhibitions = exhibitions.filter((e) => e.category === "museum").slice(0, 5);
export default function Home() {
  return <main className="container">
    <section className="hero">
      <div><div className="eyebrow">Музей фотографии · Нижний Новгород</div><h1>Увидеть мир<br/>по-новому.</h1><p>История фотографии, выставки и новые впечатления в одном месте.</p>
        <div className="hero-actions"><Link className="button" href="https://www.kassir.ru/" target="_blank">Выбрать билеты</Link><Link className="button button-dark" href="/exhibitions">Что сейчас в музее</Link></div></div>
      <div className="hero-image"><img src={assetPath("/images/figma/hero-permanent-exhibition.jpg")} alt="Зал постоянной экспозиции Русского музея фотографии" /></div>
    </section>
    <section className="section"><div className="section-heading"><div><h2>Сейчас в музее</h2><p>Выберите, с чего начать знакомство</p></div><Link className="text-link" href="/exhibitions">Все выставки ↗</Link></div>
      <div className="grid-3">
        {homeExhibitions.map((e, i) => <React.Fragment key={e.id}>
          {i === 2 && <div className="promo"><div><div className="eyebrow">Планируете визит?</div><h3>Билет в музей — за пару минут</h3><p>Оформите билеты на вход или экскурсию в пару кликов.</p></div><Link className="button" href="https://www.kassir.ru/" target="_blank">Купить билет</Link></div>}
          <article className="card"><Link href={`/exhibitions/${e.slug}`}><div className="card-image"><img src={assetPath(e.image)} alt={e.title} /></div><h3>{e.title}</h3></Link><p>{e.description}</p><Link className="text-link" href={`/exhibitions/${e.slug}`}>{i === 0 ? "Подробнее" : "Смотреть выставку"} ↗</Link></article>
        </React.Fragment>)}
      </div>
    </section>
  </main>;
}
