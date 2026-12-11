"use client";

import { useState } from "react";

/**
 * Filter chips for the ledger. Choosing a theme hides the other theme blocks
 * (`[data-theme]` inside #ledger) and fades the chosen one in. It is the
 * visitor's own click, so it works the same under reduce motion.
 */
export function ThemeFilter({ themes, total }: { themes: { key: string; chip: string }[]; total: number }) {
  const [chosen, setChosen] = useState("all");

  const [query, setQuery] = useState("");
  const [count, setCount] = useState(total);

  const choose = (key: string, value = query) => {
    setQuery(value);
    const search = value.trim().toLowerCase();
    let matches = 0;
    setChosen(key);
    document.querySelectorAll<HTMLElement>("#ledger .theme-block[data-theme]").forEach((el) => {
      const selected = key === "all" || el.dataset.theme === key;
      let found = 0;
      el.querySelectorAll<HTMLElement>(".ledger-item").forEach(row => {
        const title = row.querySelector(".title")?.textContent ?? "";
        row.hidden = !title.toLowerCase().includes(search);
        if (!row.hidden) found++;
      });
      if (selected) matches += found;
      const show = selected && (!search || found > 0);
      el.dataset.hidden = show ? "false" : "true";
      el.dataset.shown = "false";
      if (show) {
        // Restart the fade on the blocks that stay.
        void el.offsetWidth;
        el.dataset.shown = "true";
      }
    });
    setCount(matches);
  };

  const chips = [{ key: "all", chip: `All ${total}` }, ...themes];
  return (
    <div>
      <div className="press-search">
        <input type="search" aria-label="Search posts by title" placeholder="Search by title"
          value={query} onChange={event => choose(chosen, event.target.value)} />
        <span role="status">{count} {count === 1 ? "post" : "posts"}</span>
        {(query || chosen !== "all") && <button type="button" onClick={() => choose("all", "")}>Reset</button>}
      </div>
    <div className="chips" role="group" aria-label="Filter by theme">
      {chips.map((t) => (
        <button key={t.key} type="button" className="chip" aria-pressed={chosen === t.key} onClick={() => choose(t.key)}>
          {t.chip}
        </button>
      ))}
    </div>
    </div>
  );
}
