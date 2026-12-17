'use client';
import { assetPath } from "@/lib/asset-path";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Выставки", "/exhibitions"], ["Мероприятия", "/events"],
  ["Фотосалон", "/photo-studio"], ["Фотолаборатория", "/photo-lab"],
  ["Магазин", "/shop"], ["О музее", "/museum"]
];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="container site-header">
    <Link className="logo" href="/" aria-label="Русский музей фотографии — главная"><img src={assetPath("/images/logo-rmf.svg")} alt="Русский музей фотографии" /></Link>
    <nav className="nav" data-open={open}>
      {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <Link className="button header-cta" href="https://www.kassir.ru/" target="_blank" rel="noreferrer">Купить билет</Link>
    <button className="menu-toggle" aria-label={open ? "Закрыть меню" : "Открыть меню"} onClick={() => setOpen(v => !v)}>
      {open ? <X/> : <Menu/>}
    </button>
  </header>;
}