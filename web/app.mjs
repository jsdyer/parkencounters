import {
  $,
  el,
  put,
  fmt,
  action,
  modes,
  param,
  save,
  open,
  select,
} from "./ui.mjs";
import { rank, leader } from "./model.mjs";
open((rows) => {
  const years = [...new Set(rows.map((r) => r[1]))],
    names = [...new Set(rows.map((r) => r[0]))];
  const byYear = new Map(
    years.map((y) => [
      y,
      new Map(rows.filter((r) => r[1] === y).map((r) => [r[0], r])),
    ]),
  );
  let year = param("year", years, years.at(-1)),
    mode = param("mode", ["hours", "reports"], "reports"),
    a = param("a", names, "Elk"),
    b = param("b", names, "Grizzly Bear"),
    limit = 10;
  if (a === b) b = names.find((n) => n !== a);
  const val = (n, y = year) => byYear.get(y).get(n)[mode === "hours" ? 3 : 2];
  const colors = ["#83e2c6", "#ffbe68"];
  const unit = () => (mode === "hours" ? "staff hours" : "reports");
  for (const [i, key] of ["a", "b"].entries()) {
    const label = el(
      "label",
      i ? "Second animal" : "First animal",
      $("animals"),
    );
    label.style.setProperty("--color", colors[i]);
    el("select", null, label).id = key;
    select(key, names, i ? b : a, (v) => {
      if (v === (i ? a : b)) [a, b] = [b, a];
      else if (i) b = v;
      else a = v;
      render();
    });
  }
  const slider = $("year");
  slider.min = years[0];
  slider.max = years.at(-1);
  slider.oninput = () => {
    year = +slider.value;
    render();
  };
  $("swap").onclick = () => {
    [a, b] = [b, a];
    render();
  };
  function rankings() {
    const list = $("rank"),
      all = rank(names.map((n) => [n, val(n)]));
    const selected = all.filter(([n]) =>
      n.toLowerCase().includes($("filter").value.trim().toLowerCase()),
    );
    list.replaceChildren();
    for (const [n, v, r] of selected.slice(0, limit)) {
      const btn = action(list, null, () => {
        if (a === n) [a, b] = [b, a];
        else b = n;
        render();
        $("b").focus();
      });
      for (const s of [r, n, fmt(v)]) el("span", s, btn);
    }
    if (!selected.length)
      list.textContent = "No recorded matches in this year.";
    $("more").hidden = limit >= selected.length;
    put("ranking", year + " · " + all.length + " labels with " + unit());
  }
  $("filter").oninput = () => {
    limit = 10;
    rankings();
  };
  $("more").onclick = () => {
    limit += 20;
    rankings();
  };
  function render(quiz = false) {
    $("a").value = a;
    $("b").value = b;
    slider.value = year;
    put("yearlabel", year + " · " + unit());
    modes(mode, (m) => {
      mode = m;
      render();
    });
    put("answer", "");
    $("match").hidden = $("explore").hidden = quiz;
    $("quiz").hidden = !quiz;
    save({ a, b, year, mode });
    if (quiz) return;
    const x = val(a),
      y = val(b),
      top = leader(x, y);
    const bars = $("bars");
    bars.replaceChildren();
    for (const [i, n] of [a, b].entries()) {
      const box = el("div", null, bars),
        head = el("div", null, box, "spread");
      el("span", n, head);
      el("strong", fmt(val(n)), head);
      const bar = el("i", null, el("div", null, box, "line"));
      bar.style.width = (100 * (val(n) ?? 0)) / Math.max(x, y, 1) + "%";
      bar.style.background = colors[i];
    }
    put(
      "winner",
      top == null
        ? "A blank means we can’t call this one."
        : top === "tie"
          ? "It’s a tie."
          : (top === "a" ? a : b) +
            " led by " +
            fmt(Math.abs(x - y)) +
            " " +
            unit() +
            ".",
    );
    put("historytitle", a + " / " + b + " · " + unit());
    const t = $("timeline"),
      focus = t.contains(document.activeElement);
    t.replaceChildren();
    const max = Math.max(...years.flatMap((k) => [val(a, k), val(b, k)]), 1);
    years.forEach((y) => {
      const btn = action(
        t,
        null,
        () => {
          year = y;
          render();
        },
        y === year,
      );
      el("span", y, btn);
      const bars = el("span", null, btn);
      for (const n of [a, b])
        el("b", null, bars).style.width = (100 * (val(n, y) ?? 0)) / max + "%";
      el("span", fmt(val(a, y)) + " / " + fmt(val(b, y)), btn);
      if (focus && year === y) btn.focus({ preventScroll: true });
    });
    rankings();
  }
  const pick = (items) => items[Math.floor(Math.random() * items.length)];
  $("play").onclick = () => {
    year = pick(years);
    const high = rank(names.map((n) => [n, val(n)])).slice(0, 15);
    a = pick(high)[0];
    b = pick(high.filter(([n, v]) => v !== val(a)))[0];
    render(true);
    put("quiztitle", "Which had more " + unit() + " in " + year + "?");
    const choices = $("choices");
    choices.replaceChildren();
    for (const n of [a, b])
      action(choices, n, () => {
        render();
        put(
          "answer",
          val(n) === Math.max(val(a), val(b))
            ? "You called it!"
            : "You picked " + n + ". See the difference below.",
        );
        $("play").focus();
      });
    choices.firstChild.focus();
  };
  render();
});
