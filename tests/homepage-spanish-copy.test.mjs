import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { homeCopy } from "../src/content/home.ts";

function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, shape(value[key])]),
    );
  }
  return typeof value;
}

test("homepage has a complete Spanish editorial copy matching the English structure", () => {
  assert.deepEqual(shape(homeCopy.es), shape(homeCopy.en));
  assert.equal(homeCopy.es.pillars.length, 5);
  assert.match(homeCopy.es.hero.subtitle, /padres/);
  assert.match(homeCopy.es.resources.note, /directorio/);
  assert.notEqual(homeCopy.es.hero.titleA, homeCopy.en.hero.titleA);
});

test("homepage and shared header select Spanish content rather than English fallbacks", async () => {
  const [route, header] = await Promise.all([
    readFile(new URL("../src/routes/index.tsx", import.meta.url), "utf8"),
    readFile(new URL("../src/components/SiteHeader.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(route, /const copy = homeCopy\[lang\];/);
  assert.match(route, /lang === "es" \? "Edificio residencial en Montreal"/);
  assert.match(route, /lang === "es" \? "Voluntarios preparando ayuda alimentaria"/);
  assert.match(route, /lang === "es" \? "Ayuda material internacional"/);
  assert.match(header, /lang === "es" \? "Comenzar"/);
  assert.match(header, /lang === "es" \? "Cuenta TAKATAK"/);
  assert.match(header, /lang === "es" \? "Menú"/);
});

test("homepage document metadata follows the selected Spanish locale", async () => {
  const route = await readFile(new URL("../src/routes/index.tsx", import.meta.url), "utf8");

  assert.match(route, /es: \{\s*title: "REVERS CANADA — RêvPÈRE: empleo y autonomía"/);
  assert.match(route, /description:\s*"RêvPÈRE acompaña a los padres de Montreal/);
  assert.match(route, /document\.title = metadata\.title;/);
  assert.match(route, /meta\[name="description"\]/);
  assert.match(route, /meta\[property="og:description"\]/);
  assert.doesNotMatch(route, /FR\/EN editorial copy/);
});
