"use client";

import { assetPath } from "@/lib/asset-path";
import { useMemo, useState } from "react";
import Fuse from "fuse.js";

type Item = {
  title: string;
  description: string;
  category: string;
  slug: string;
  image?: string;
};

export function SearchFilter<T extends Item>({
  items,
  categories,
  hrefPrefix,
}: {
  items: T[];
  categories: string[];
  hrefPrefix: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Все");
  const fuse = useMemo(
    () => new Fuse(items, { keys: ["title", "description"], threshold: 0.35 }),
    [items]
  );
  const filtered = (query ? fuse.search(query).map((x) => x.item) : items).filter(
    (x) => category === "Все" || x.category === category
  );

  return (
    <>
      <div className="toolbar">
        <input
          className="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по названию..."
          aria-label="Поиск"
        />
        {["Все", ...categories].map((c) => (
          <button
            className="chip"
            key={c}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid-3">
        {filtered.map((item) => (
          <article className="card" key={item.slug}>
            <a href={assetPath(`${hrefPrefix}/${item.slug}/`)}>
              <div className="card-image">
                {item.image ? (
                  <img src={assetPath(item.image)} alt={item.title} loading="lazy" />
                ) : null}
              </div>
              <h3>{item.title}</h3>
            </a>
            <p>{item.description}</p>
            <a className="text-link" href={assetPath(`${hrefPrefix}/${item.slug}/`)}>
              Подробнее ↗
            </a>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p>Ничего не найдено. Попробуйте изменить запрос.</p>}
    </>
  );
}
