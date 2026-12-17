import { assetPath } from "@/lib/asset-path";
import Link from "next/link";
export function Footer() {
  return <footer className="site-footer"><div className="container footer-inner">
    <div><Link className="footer-logo" href="/" aria-label="Русский музей фотографии — главная"><img src={assetPath("/images/logo-rmf.webp")} alt="Русский музей фотографии" /></Link><p>Нижний Новгород, улица Пискунова, 9А</p><p>8 (831) 437-37-43</p></div>
    <div><p>Вторник–Воскресенье</p><p>11:00–19:00</p><p>Понедельник — выходной</p></div>
    <div><p>Покупка билетов</p><a href="https://www.kassir.ru/" target="_blank" rel="noreferrer">Kassir.ru ↗</a></div>
  </div></footer>;
}