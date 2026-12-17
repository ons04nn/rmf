import { assetPath } from "@/lib/asset-path";
import { Breadcrumbs } from "@/components/breadcrumbs";
import Link from "next/link";
export default function PhotoStudio(){return <main className="container"><Breadcrumbs items={[{ label: "Фотосалон" }]} />
<header className="page-intro"><div className="eyebrow">Услуги</div><h1>Фотосалон</h1><p>Фотографии на документы и другие услуги фотосалона.</p></header>
<section className="service-feature"><div className="service-copy"><h2>Фотографии для важных моментов</h2><p>В фотосалоне можно сделать фотографии на документы и заказать художественную съёмку.</p><Link className="button" href="/photo-studio/documents">Фото на документы</Link></div><div className="service-photo"><img src={assetPath("/images/figma/photo-studio.jpg")} alt="Фотосъёмка в фотосалоне музея"/></div></section>
<section className="section"><h2>Услуги фотосалона</h2><div className="info-grid"><article className="info-card"><h3>Фото на документы</h3><p>Снимки установленного формата для документов.</p><Link className="text-link" href="/photo-studio/documents">Форматы и цены ↗</Link></article><article className="info-card"><h3>Художественная съёмка</h3><p>Уточните доступные варианты и условия по телефону.</p></article></div></section>
<section className="service-hours"><div><h2>Режим работы</h2><p>Вторник–Воскресенье · 11:00–19:00</p><p>Понедельник · Выходной</p></div><div><h3>Запись и уточнение услуг</h3><p>8 (831) 437-37-43</p><Link className="button" href="/photo-studio/booking">Как записаться</Link></div></section>
</main>}