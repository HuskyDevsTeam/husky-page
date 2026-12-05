# Revisión de la rama `feat/seo-optimization`

Commits revisados: `3599649` (arquitectura SEO bilingüe, landings de servicios, páginas legales, optimización de medios) y `647b2e8` (banners de servicios, proyectos de referencia, títulos alineados a la izquierda).

**Estado general:** `bun run build` termina bien, `svelte-check` da 0 errores y 0 warnings, y las 14 rutas (7 EN + 7 ES) se prerenderizan con `lang`, canonical, `hreflang`, Open Graph, JSON-LD y un único `<h1>`. Los puntos de abajo son lo que encontré en la revisión.

## Estado de las correcciones

| # | Punto | Estado |
|---|---|---|
| 1 | Skip link invisible | ✅ Aplicado: `sr-only focus:not-sr-only` en `+layout.svelte` |
| 2 | `lastmod` del sitemap fijo | ✅ Aplicado: fecha del build |
| 3 | Idioma no se adapta al visitante | ✅ Aplicado: aviso `LanguageSuggestion.svelte` + `utils/languagePreference.js` |
| 4 | `og:locale` es_ES | ✅ Aplicado: `es_VE` |
| 5 | `ProfessionalService` sin dirección | ✅ Aplicado: cambiado a `Organization` (y quitado `availableLanguage` del nivel raíz, que no es válido ahí; sigue en `contactPoint`) |
| 6 | FAQ sin resultado enriquecido | Sin cambios (decisión) |
| 7 | Alt redundante en proyectos | ✅ Aplicado: `Captura del proyecto X` / `X project screenshot` |
| 8 | Video de 33 MB en el historial | Pendiente, opcional |

**Cómo quedó el punto 3:** el aviso aparece abajo a la izquierda (fijo, no mueve el layout) solo cuando el idioma preferido del visitante no coincide con el de la URL. La preferencia es la elección guardada en `localStorage.language` (`ES`/`EN`); si no hay, se usa el primer idioma del navegador. Todo el texto del aviso está en el idioma sugerido. *Ver en …* guarda ese idioma y navega a la URL equivalente; *Quedarme en esta versión* o la X guardan el idioma actual y no vuelve a aparecer. El selector del header guarda la preferencia con la misma función, y el aviso la vuelve a leer en cada navegación. Solo se renderiza después del montaje, así que el HTML que ven los buscadores no cambia y nunca hay redirección.

Verificado: `bun run build` y `svelte-check` sin errores; en el navegador probé el skip link con `Tab`, el aviso con preferencia `ES` en `/` y `/terms`, aceptar, cerrar y cambiar con el selector, sin errores de consola.

---

## Problemas

### 1. El enlace "saltar al contenido" no se ve al enfocarlo

**Dónde:** `src/routes/+layout.svelte` y la clase `.visually-hidden` de `src/app.css`.

**Problema:** `.visually-hidden` aplica `width: 1px` y `clip: rect(0 0 0 0)`. Las clases `focus:fixed focus:px-4 ...` no quitan ni el recorte ni el ancho, así que quien navega con teclado enfoca un enlace de 1 px que casi no se ve. Falla WCAG 2.4.1 / 2.4.7.

**Solución:** usar las utilidades de Tailwind `sr-only` / `focus:not-sr-only`, que sí deshacen el recorte al enfocar:

```svelte
<a
	href="#main-content"
	class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded focus:bg-[var(--color-surface-brand)] focus:text-[var(--color-text-primary-invert)]"
>
	{glosary.layout.skip_to_content}
</a>
```

Comprobación: cargar la página, pulsar `Tab` una vez y confirmar que el enlace aparece arriba a la izquierda y lleva a `#main-content`.

---

### 2. La fecha del sitemap está escrita a mano

**Dónde:** `src/routes/sitemap.xml/+server.js` → `const today = '2026-12-05';`

**Problema:** todas las URLs van a decir para siempre que se modificaron el 5 de diciembre de 2026. Cuando Google ve un `lastmod` que no coincide con los cambios reales, deja de fiarse de él.

**Solución:** generar la fecha al momento del build. Como el endpoint se prerenderiza, se evalúa en cada build:

```js
const today = new Date().toISOString().slice(0, 10);
```

Alternativa más simple: quitar `<lastmod>` (y de paso `changefreq`/`priority`, que Google ignora). Así el sitemap queda solo con `loc` y los `xhtml:link` de idioma.

---

### 3. El idioma ya no se adapta al visitante y queda código sin uso

**Dónde:** `src/routes/+layout.svelte` y `src/routes/sections/LanguageSelector.svelte` (`saveLanguage`).

**Problema:** antes el sitio elegía el idioma según `localStorage.language` o `navigator.languages`. Ahora depende solo de la URL. Para SEO es correcto, porque cada idioma tiene su URL y no conviene redirigir solo. Pero:

- Un visitante con el navegador en español que entra a `/` ve la versión en inglés y tiene que descubrir el selector.
- `saveLanguage` sigue escribiendo `localStorage.language` y ya nadie lo lee. Es código que no hace nada.

**Solución:** no redirigir automáticamente (eso confunde a Googlebot, que rastrea en inglés). En su lugar, mostrar una sugerencia que se pueda cerrar, usando lo que ya se guarda:

1. En el layout, solo en el navegador: si la ruta es inglesa y (`localStorage.language === 'ES'` o, si no hay preferencia guardada, `navigator.languages` empieza por `es`), mostrar un aviso del tipo *"¿Prefieres ver el sitio en español? → Ver en español"* que enlace a `getAlternatePaths(pathname).es`. Hacer el caso equivalente para la ruta española con preferencia inglesa.
2. Al cerrar el aviso o elegir idioma en el selector, guardar la preferencia (`saveLanguage`) para no volver a mostrarlo.

Si no se quiere el aviso, entonces borrar `saveLanguage` y la escritura en `localStorage` para no dejar código muerto.

---

## Detalles menores

### 4. `og:locale` en español apunta a España

**Dónde:** `src/lib/components/SeoHead.svelte` → `lang === 'es' ? 'es_ES' : 'en_US'`.

**Problema:** el público objetivo es Venezuela y Latinoamérica (así lo dice también `areaServed`).

**Solución:** usar `es_VE`, tanto en `og:locale` como en `og:locale:alternate`.

### 5. Esquema `ProfessionalService` sin dirección

**Dónde:** `src/lib/utils/seo.js` → `buildOrganizationSchema`.

**Problema:** `ProfessionalService` es un subtipo de `LocalBusiness`, y el validador de Google espera `address` para ese tipo. Sin ella aparecen avisos en Rich Results Test.

**Solución:** si no hay oficina física que publicar, cambiar `'@type'` a `'Organization'` (conserva `logo`, `sameAs` y `contactPoint`). Si la hay, añadir:

```js
address: {
	'@type': 'PostalAddress',
	addressLocality: '<ciudad>',
	addressCountry: 'VE'
}
```

### 6. FAQ en JSON-LD sin resultado enriquecido

**Dónde:** `buildServiceSchemas` en `src/lib/utils/seo.js`.

**Problema:** desde 2023 Google solo muestra las FAQ como resultado enriquecido para sitios gubernamentales y de salud. El esquema no hace daño, pero no va a aparecer en los resultados.

**Solución:** dejarlo como está (otros buscadores y los LLM sí lo leen) y no contar con ese resultado enriquecido. No requiere cambios.

### 7. Textos alternativos redundantes en las tarjetas de proyectos

**Dónde:** `src/lib/components/ServiceLanding.svelte` → `alt="{project.title} — {project.description}"`.

**Problema:** el título y la descripción ya están como texto justo al lado. El lector de pantalla los lee dos veces.

**Solución:** usar un alt breve que describa la imagen, por ejemplo `alt={lang === 'es' ? \`Captura de ${project.title}\` : \`${project.title} screenshot\`}`. Si la imagen es puramente decorativa, usar `alt=""`.

### 8. El video viejo de 33 MB sigue en el historial de git

**Dónde:** `src/lib/videos/contact_banner_video.webm` (versión anterior a `3599649`).

**Problema:** el archivo se redujo a 2,3 MB, pero la versión de 33 MB sigue en el historial y cada `git clone` la descarga.

**Solución:** solo si el tamaño del repo molesta, purgarlo con `git filter-repo --path src/lib/videos/contact_banner_video.webm --invert-paths` y volver a añadir la versión actual. Esto reescribe el historial: hay que coordinarlo con todo el equipo y hacer force-push. Si no molesta, dejarlo.

---

## Orden recomendado

1. Problema 1 (accesibilidad, cambio de una línea).
2. Problema 2 (una línea).
3. Detalles 4, 5 y 7 (cambios pequeños en el SEO y en los textos alternativos).
4. Problema 3 (decidir entre el aviso de idioma o borrar el código sin uso).
5. Detalle 8, solo si hace falta.

Después de los cambios: volver a correr `bun run build` y `bunx svelte-check`, y validar una página de servicio en [Rich Results Test](https://search.google.com/test/rich-results) y la home en el [Schema Markup Validator](https://validator.schema.org/).
