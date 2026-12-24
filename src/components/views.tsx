import { articles, BENEFITS_HUB, benefits, blogCategoryOrder, CATALOG, categoryOrder, essentialOils, featured, guideAliases, pages, POSTS_PER_PAGE, products, type Article, type BlogCategory, type Product } from "@/content/registry";
import { site } from "@/content/business";
import { article, benefit, page, product, render, type Rendered } from "@/lib/content";
import { href, ui, type Locale } from "@/lib/i18n";
import { absolute, blogPageCount } from "@/lib/routes";
import { Band, Breadcrumbs, Faq, JsonLd, Photo, ProductCard, Specimen } from "./ui";
import Filter from "./Filter";
import QuoteForm from "./QuoteForm";

const find = (slug: string) => products.find((p) => p.slug === slug)!;
const contactUrl = (l: Locale, slug: string, topic: string) => `${href(l, "contact")}?product=${slug}&topic=${topic}`;

/* ---------- shared pieces ---------- */
function Body({ l, r }: { l: Locale; r: Rendered }) {
  const t = ui(l);
  return (
    <>
      {r.parts.map((x, i) => {
        if (x.type === "html") return <div key={i} className="prose mt-10 first:mt-0" dangerouslySetInnerHTML={{ __html: x.value }} />;
        if (x.type === "photo") return <figure key={i} className="my-10 max-w-[42rem]"><Photo l={l} id={x.value} className="w-full" sizes="(min-width: 48rem) 42rem, 100vw" /></figure>;
        if (x.type === "eo-list")
          return (
            <ul key={i} className="my-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
              {essentialOils.map((s) => <li key={s}><ProductCard p={find(s)} l={l} /></li>)}
            </ul>
          );
        return (
          <ul key={i} className="my-10 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
            {t.finished.map(([img, name]) => (
              <li key={img}><Photo l={l} id={img} alt={name} className="aspect-square w-full bg-stone object-cover" sizes="(min-width: 48rem) 20vw, 45vw" /><p className="mt-2.5 leading-snug">{name}</p></li>
            ))}
          </ul>
        );
      })}
    </>
  );
}
function Toc({ r, title, faqTitle }: { r: Rendered; title: string; faqTitle?: string }) {
  if (r.toc.length < 4) return null;
  return (
    <nav aria-label={title}>
      <p className="font-semibold">{title}</p>
      <ul className="mt-3 space-y-2 border-s border-line ps-4 text-[0.98rem] leading-snug text-soft">
        {r.toc.map((s) => <li key={s.id}><a href={`#${s.id}`} className="no-underline hover:text-ink hover:underline">{s.title}</a></li>)}
        {r.faq.length > 0 && <li><a href="#faq" className="no-underline hover:text-ink hover:underline">{faqTitle}</a></li>}
      </ul>
    </nav>
  );
}
function ProductGrid({ l, slugs }: { l: Locale; slugs: string[] }) {
  return <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">{slugs.map((s) => <li key={s}><ProductCard p={find(s)} l={l} heading="p" /></li>)}</ul>;
}
function ArticleCard({ a, l, big }: { a: Article; l: Locale; big?: boolean }) {
  const e = article(l, a.slug);
  return (
    <a href={href(l, `blog-details/${a.slug}`)} className="card group block no-underline">
      <span className="block aspect-[3/2] overflow-hidden bg-stone"><Photo l={l} id={a.img} className="h-full w-full object-cover" sizes={big ? "(min-width: 64rem) 55vw, 95vw" : "(min-width: 64rem) 28vw, 90vw"} /></span>
      <span className="mt-4 block text-sm text-soft">{ui(l).blogCats[a.cat][0]}</span>
      <h3 className={`${big ? "h-lg" : "h-md"} mt-1 group-hover:underline group-hover:decoration-1`}>{e.name}</h3>
      <span className="mt-1.5 block leading-normal text-soft">{e.summary}</span>
    </a>
  );
}
/** Resolves a registry "learn" reference to a link. */
function LearnLinks({ l, items }: { l: Locale; items: string[] }) {
  const t = ui(l);
  return (
    <ul className="mt-6 border-t border-ink">
      {items.map((s) => {
        const e = s.startsWith("blog-details/") ? article(l, s.slice(13)) : benefits.some((b) => b.slug === s) ? benefit(l, s) : pages[s] ? page(l, s) : product(l, s);
        return (
          <li key={s} className="border-b border-line">
            <a href={href(l, s)} className="group grid gap-1 py-4 no-underline md:grid-cols-[1fr_1.4fr_auto] md:items-baseline md:gap-8">
              <span className="font-semibold group-hover:underline">{e.name}</span><span className="text-soft">{e.summary}</span><span className="text-nila">{t.cta.read}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
function QuoteBand({ l, slug }: { l: Locale; slug?: string }) {
  const t = ui(l);
  return (
    <section className="grid bg-nila text-white lg:grid-cols-[1.25fr_1fr]">
      <div className="px-5 py-16 md:px-10 md:py-24 lg:ps-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))]">
        <h2 className="h-lg max-w-xl">{t.home.cTitle}</h2>
        <p className="mt-4 max-w-lg text-lg text-white/90">{t.home.cText}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={slug ? contactUrl(l, slug, "quote") : href(l, "contact")} rel={slug ? "nofollow" : undefined} className="btn btn-light">{t.cta.quote}</a>
          <a href={`https://wa.me/${site.whatsapp}`} rel="noopener" className="inline-flex min-h-12 items-center font-semibold underline">WhatsApp&nbsp;<span dir="ltr">{site.phoneDisplay}</span></a>
        </div>
      </div>
      <div className="relative min-h-64 lg:min-h-0"><Photo l={l} id="hero-nila" className="absolute inset-0 h-full w-full object-cover" /></div>
    </section>
  );
}
function PageHead({ h, lead, children }: { h: string; lead?: string; children?: React.ReactNode }) {
  return <header className="wrap pb-10 pt-8 md:pb-14 md:pt-12"><h1 className="h-xl max-w-4xl">{h}</h1>{lead && <p className="mt-5 max-w-2xl text-xl leading-relaxed text-soft">{lead}</p>}{children}</header>;
}

/* ---------- home ---------- */
/** [photo, product, index of the label in home.strip]. The first tile is the large one. */
const heroTiles: [string, string, number][] = [["hero-nila", "moroccan-nila-powder", 0], ["roses", "wholesale-pure-rosewater-from-morocco-organic-natural", 4], ["hero-aker", "fassi-powder", 1], ["argan-nuts", products[0].slug, 3], ["black-soap", "moroccan-black-soap-suppliers-wholesale-africa-benefits", 5], ["hero-sidr", "sidr-powder", 2]];
const catImages: Record<string, string> = { oils: "prickly-pear-oil-light", powders: "aker-fassi-jar", hammam: "kessa-soap", hydrosols: "rose-water", essential: "eo-blue-tansy", finished: "private-label-jars", culinary: "argan-oil-tagine" };

export function Home({ l }: { l: Locale }) {
  const t = ui(l), h = t.home;
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1 className="hero-title">{h.h}</h1>
          <p className="mt-6 max-w-md text-xl leading-relaxed text-soft">{h.lead}</p>
          <div className="mt-8 flex flex-wrap gap-4"><a href={href(l, "contact")} className="btn btn-main">{t.cta.quote}</a><a href={href(l, CATALOG)} className="btn btn-line">{h.cta2}</a></div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-5 border-t border-line pt-5">
            {h.facts.map(([a, b]) => <div key={a}><dt className="font-display text-xl leading-tight md:text-2xl">{a}</dt><dd className="mt-1.5 text-sm leading-snug text-soft">{b}</dd></div>)}
          </dl>
        </div>
        <div className="hero-tiles">
          {heroTiles.map(([img, slug, n], i) => <a key={img} href={href(l, slug)} className="hero-tile"><Photo l={l} id={img} eager sizes={i ? "(min-width: 64rem) 28vw, 60vw" : "(min-width: 64rem) 44vw, 100vw"} /><span>{h.strip[n]}</span></a>)}
        </div>
      </section>

      <Band>
        <div className="grid gap-10 lg:grid-cols-[1fr_2.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="h-lg">{h.catTitle}</h2>
            <p className="mt-4 max-w-md text-lg text-ink">{h.catLead}</p>
            <p className="mt-4 max-w-md leading-relaxed text-soft">{h.catBody}</p>
            <dl className="mt-7 border-t border-ink">
              {h.catSpecs.map(([k, v]) => (
                <div key={k} className="border-b border-line py-3">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-ink">{k}</dt>
                  <dd className="mt-0.5 text-sm leading-snug text-soft">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={href(l, CATALOG)} className="btn btn-main">{t.nav.allProducts}</a>
              <a href={href(l, "contact")} className="btn btn-line">{t.cta.quote}</a>
            </div>
          </div>
          <ul className="border-t border-ink">
            {categoryOrder.map((c) => {
              const n = products.filter((p) => p.cat === c && p.slug !== "essential-oils-wholesale-suppliers").length;
              const only = products.filter((p) => p.cat === c);
              const to = c === "essential" ? "essential-oils-wholesale-suppliers" : only.length === 1 ? only[0].slug : `${CATALOG}#${c}`;
              return (
                <li key={c} className="border-b border-line">
                  <a href={href(l, to)} className="group flex items-center gap-5 py-4 no-underline">
                    <Photo l={l} id={catImages[c]} alt={t.cats[c][0]} className="size-20 shrink-0 object-cover" sizes="80px" />
                    <span className="flex-1"><span className="h-md block font-display group-hover:underline group-hover:decoration-1">{t.cats[c][0]}</span><span className="block text-soft">{t.cats[c][1]}</span></span>
                    <span className="text-soft tabular-nums">{n}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </Band>

      <Band tone="stone">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4"><h2 className="h-lg">{h.featTitle}</h2><a href={href(l, CATALOG)} className="link">{t.nav.allProducts}</a></div>
        <ProductGrid l={l} slugs={featured} />
      </Band>

      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-6">
            <video
              src="/videos/nila-mask.mp4"
              poster="/images/nila-mask-pail.webp"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Moroccan Blue Nila Face Mask preparation"
              className="aspect-[9/16] max-h-[38rem] w-full max-w-sm bg-stone object-cover"
            />
          </div>
          <div className="lg:col-span-6">
            <h2 className="h-lg">{h.originTitle}</h2>
            {h.originText.map((x) => <p key={x} className="mt-4">{x}</p>)}
            <a href={href(l, "about-organica-group-sarl")} className="link mt-5 inline-block">{h.originLink}</a>
            <figure className="mt-8 flex items-end gap-4"><Photo l={l} id="argan-cooperative" className="w-52" /><figcaption className="max-w-40 text-sm leading-snug text-soft">{h.originCap}</figcaption></figure>
          </div>
        </div>
      </Band>

      <Band tone="stone">
        <h2 className="h-lg max-w-2xl">{h.wsTitle}</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {h.ws.map(([a, b], i) => <li key={a} className="border-t-2 border-ink pt-5"><span className="font-display text-4xl text-nila" aria-hidden>{(i + 1).toLocaleString("en")}</span><p className="font-display h-md mt-3">{a}</p><p className="mt-2 text-soft">{b}</p></li>)}
        </ol>
      </Band>

      <section className="grid lg:grid-cols-2">
        <Photo l={l} id="private-label-jars" className="h-full max-h-[44rem] w-full object-cover" />
        <div className="px-5 py-16 md:px-10 lg:py-24 lg:pe-[max(2.5rem,calc((100vw-84rem)/2+2.5rem))] lg:ps-16">
          <h2 className="h-lg">{h.plTitle}</h2><p className="mt-4 max-w-lg text-lg">{h.plText}</p>
          <ol className="mt-8 border-t border-ink">{h.plSteps.map((s, i) => <li key={s} className="flex gap-5 border-b border-line py-3.5 text-lg"><span className="w-5 text-nila tabular-nums" aria-hidden>{i + 1}</span>{s}</li>)}</ol>
          <div className="mt-8 flex flex-wrap items-center gap-6"><a href={`${href(l, "contact")}?topic=private`} rel="nofollow" className="btn btn-main">{t.cta.private}</a><a href={href(l, "private-label")} className="link">{h.plLink}</a></div>
        </div>
      </section>

      <Band tone="ink">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20"><h2 className="h-lg">{h.qTitle}</h2><div><p className="text-xl leading-relaxed text-white/90">{h.qText}</p><a href={href(l, "quality-control")} className="mt-6 inline-block font-semibold underline">{h.qLink}</a></div></div>
      </Band>

      <Band>
        <div className="grid gap-10 lg:grid-cols-[1fr_2.1fr] lg:gap-16">
          <h2 className="h-lg">{h.indTitle}</h2>
          <dl className="border-t border-ink">{h.ind.map(([a, b]) => <div key={a} className="grid gap-1 border-b border-line py-4 md:grid-cols-[1fr_1.4fr] md:gap-8"><dt className="font-semibold">{a}</dt><dd className="text-soft">{b}</dd></div>)}</dl>
        </div>
      </Band>

      <Band tone="stone">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6"><div><h2 className="h-lg">{h.eduTitle}</h2><p className="mt-3 max-w-lg text-soft">{h.eduLead}</p></div><p className="flex gap-6"><a href={href(l, BENEFITS_HUB)} className="link">{h.eduBenefits}</a><a href={href(l, "blog")} className="link">{h.eduBlog}</a></p></div>
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <ArticleCard a={articles.find((a) => a.slug === "argan-oil-and-the-importance-of-the-argan-tree-in-morocco")!} l={l} big />
          <ul className="border-t border-ink">{benefits.slice(0, 6).map((b) => { const e = benefit(l, b.slug); return <li key={b.slug} className="border-b border-line"><a href={href(l, b.slug)} className="group block py-4 no-underline"><p className="font-display h-md group-hover:underline group-hover:decoration-1">{e.name}</p><p className="text-soft">{e.summary}</p></a></li>; })}</ul>
        </div>
      </Band>

      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div><h2 className="h-lg">{h.expTitle}</h2><p className="mt-4 max-w-lg text-lg">{h.expText}</p><a href={href(l, "delivery-Information")} className="link mt-5 inline-block">{h.expLink}</a></div>
          <Photo l={l} id="pallet" className="aspect-[4/3] w-full object-cover" />
        </div>
      </Band>
      <QuoteBand l={l} />
    </>
  );
}

/* ---------- catalogue ---------- */
export function Catalog({ l }: { l: Locale }) {
  const t = ui(l), c = t.catalog;
  const ordered = categoryOrder.flatMap((k) => products.filter((p) => p.cat === k));
  return (
    <>
      <Breadcrumbs l={l} path={CATALOG} items={[{ name: t.nav.products }]} />
      <PageHead h={c.h} lead={c.intro} />
      <div className="wrap pb-24">
        <Filter targetId="catalog" hideWhenActive=".cat-head" items={ordered.map((p) => { const e = product(l, p.slug); return { id: p.slug, cat: p.cat, text: `${e.name} ${e.summary} ${p.botanical ?? ""} ${p.inci ?? ""} ${t.cats[p.cat][0]}` }; })}
          cats={categoryOrder.map((k) => ({ id: k, name: t.cats[k][0] }))} labels={{ search: c.search, all: t.cta.all, none: c.none, count: c.count, filter: c.filter }} />
        <div id="catalog" className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-4">
          {categoryOrder.map((k) => [
            <div key={k} id={k} className="cat-head col-span-full border-t border-ink pt-5"><h2 className="h-lg">{t.cats[k][0]}</h2><p className="mt-1 text-soft">{t.cats[k][1]}</p></div>,
            ...products.filter((p) => p.cat === k).map((p) => <div key={p.slug} data-id={p.slug}><ProductCard p={p} l={l} /></div>),
          ])}
        </div>
      </div>
      <QuoteBand l={l} />
    </>
  );
}

/* ---------- product ---------- */
export function ProductView({ l, p }: { l: Locale; p: Product }) {
  const t = ui(l), e = product(l, p.slug), r = render(l, e.body), x = t.product;
  const val = (k?: string) => (k ? (t.values as Record<string, string>)[k] ?? (x as unknown as Record<string, string>)[k] ?? k : undefined);
  // In Arabic each size is isolated, otherwise "10 kg, 25 kg" is reordered on screen.
  const packs = p.packs?.map((k) => (val(k) === k && l === "ar" ? `\u2066${k}\u2069` : val(k))).join(l === "ar" ? "، " : ", ");
  const facts: [string, string | undefined, boolean?][] = [
    [x.botanical, p.botanical, true], [x.inci, p.inci, true], [x.origin, val(p.origin)], [x.method, val(p.method)], [x.form, val(p.form)], [x.packs, packs],
  ];
  return (
    <>
      <Breadcrumbs l={l} path={p.slug} items={[{ name: t.nav.products, path: CATALOG }, { name: e.name }]} />
      <section className="wrap grid gap-8 pb-16 pt-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div>
          <div className="aspect-[5/4] overflow-hidden bg-stone">{p.img ? <Photo l={l} id={p.img} eager className="h-full w-full object-cover" /> : <Specimen p={p} l={l} large />}</div>
          <span className="swatch" style={{ "--tone": p.tone } as React.CSSProperties} aria-hidden />
          {p.gallery && <ul className="mt-4 grid grid-cols-3 gap-4">{p.gallery.map((g) => <li key={g}><Photo l={l} id={g} className="aspect-square w-full bg-stone object-cover" sizes="(min-width: 64rem) 17vw, 30vw" /></li>)}</ul>}
        </div>
        <div className="lg:pt-2">
          <h1 className="h-xl !text-[clamp(2rem,1.5rem+1.9vw,3.2rem)]">{e.h1}</h1>
          <p className="mt-4 text-xl leading-relaxed text-soft">{e.summary}</p>
          <dl className="mt-7 border-t border-ink">
            {facts.filter((f) => f[1]).map(([k, v, latin]) => (
              <div key={k} className="grid grid-cols-[9.5rem_1fr] gap-4 border-b border-line py-2.5 text-[1rem]"><dt className="text-soft">{k}</dt><dd className="font-medium">{latin ? <bdi dir="ltr" className={k === x.botanical ? "italic" : ""}>{v}</bdi> : v}</dd></div>
            ))}
          </dl>
          {p.inci && <p className="mt-2 text-sm text-soft">{x.inciNote}</p>}
          <div className="mt-7 flex flex-wrap gap-3"><a href={contactUrl(l, p.slug, "quote")} rel="nofollow" className="btn btn-main">{t.cta.quote}</a><a href={contactUrl(l, p.slug, "sample")} rel="nofollow" className="btn btn-line">{t.cta.sample}</a></div>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2"><a href={contactUrl(l, p.slug, "info")} rel="nofollow" className="link">{t.cta.info}</a><a href={contactUrl(l, p.slug, "private")} rel="nofollow" className="link">{t.cta.private}</a></p>
        </div>
      </section>
      <div className="wrap grid gap-12 pb-20 *:min-w-0 lg:grid-cols-[1fr_17rem] lg:gap-20">
        <div><Body l={l} r={r} /></div>
        <aside className="hidden lg:block"><div className="sticky top-28"><Toc r={r} title={x.contents} faqTitle={ui(l).product.faq} /></div></aside>
      </div>
      <Band tone="stone">
        <h2 className="h-lg">{x.buying}</h2><p className="mt-4 max-w-2xl text-lg">{x.buyingText}</p>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {([[x.packs, `${packs ?? x.onRequest}. ${x.packsText}`], [x.sampleTitle, x.sampleText, "free-sample"], [x.plTitle, x.plText, "private-label"], [x.docTitle, x.docText, "quality-control"], [x.storeTitle, t.storage[p.storage]]] as [string, string, string?][]).map(([a, b, to]) => (
            <div key={a} className="border-t border-ink pt-4"><dt className="font-semibold">{to ? <a href={href(l, to)} className="underline hover:text-nila">{a}</a> : a}</dt><dd className="mt-1.5 text-soft">{b}</dd></div>
          ))}
        </dl>
      </Band>
      <Band>
        <div className="grid gap-16 lg:grid-cols-2"><Faq items={r.faq} title={page(l, "faq").h1} /><section><h2 className="h-lg">{x.learn}</h2><LearnLinks l={l} items={p.learn} /></section></div>
      </Band>
      <Band tone="stone"><h2 className="h-lg mb-10">{x.related}</h2><ProductGrid l={l} slugs={p.related} /></Band>
      <QuoteBand l={l} slug={p.slug} />
    </>
  );
}

/* ---------- benefits ---------- */
export function BenefitsHub({ l }: { l: Locale }) {
  const t = ui(l), e = benefit(l, BENEFITS_HUB);
  return (
    <>
      <Breadcrumbs l={l} path={BENEFITS_HUB} items={[{ name: t.nav.benefits }]} />
      <PageHead h={e.h1} lead={t.benefitsHub.intro} />
      <ul className="wrap grid gap-x-8 gap-y-14 pb-16 md:grid-cols-2">
        {benefits.map((b) => { const x = benefit(l, b.slug); return (
          <li key={b.slug}><a href={href(l, b.slug)} className="card group grid grid-cols-[7.5rem_1fr] items-center gap-6 no-underline sm:grid-cols-[12rem_1fr]"><span className="block aspect-square overflow-hidden bg-stone"><Photo l={l} id={b.img} className="h-full w-full object-cover" sizes="12rem" /></span><span><h2 className="h-md group-hover:underline group-hover:decoration-1">{x.name}</h2><span className="mt-1.5 block text-soft">{x.summary}</span></span></a></li>
        ); })}
      </ul>
      <p className="wrap pb-20 text-lg"><span className="block max-w-2xl border-t border-ink pt-5">{t.benefitsHub.note}</span></p>
      <QuoteBand l={l} />
    </>
  );
}
export function BenefitView({ l, slug }: { l: Locale; slug: string }) {
  const t = ui(l), b = benefits.find((x) => x.slug === slug)!, e = benefit(l, slug), r = render(l, e.body);
  return (
    <>
      <Breadcrumbs l={l} path={slug} items={[{ name: t.nav.benefits, path: BENEFITS_HUB }, { name: e.name }]} />
      <header className="wrap grid items-center gap-8 pb-14 pt-8 lg:grid-cols-[1.3fr_1fr] lg:gap-16"><div><h1 className="h-xl">{e.h1}</h1><p className="mt-5 max-w-xl text-xl leading-relaxed text-soft">{e.summary}</p></div><Photo l={l} id={b.img} eager className="aspect-[4/3] w-full bg-stone object-cover" /></header>
      <div className="wrap grid gap-12 pb-20 *:min-w-0 lg:grid-cols-[1fr_17rem] lg:gap-20">
        <article><Body l={l} r={r} /><div className="mt-16"><Faq items={r.faq} title={page(l, "faq").h1} /></div></article>
        <aside><div className="space-y-10 lg:sticky lg:top-28"><div className="hidden lg:block"><Toc r={r} title={t.product.contents} faqTitle={ui(l).product.faq} /></div>{b.product && <div><p className="mb-4 font-semibold">{t.benefitsHub.productLink}</p><ProductCard p={find(b.product)} l={l} /></div>}</div></aside>
      </div>
      <Band tone="stone"><h2 className="h-lg mb-10">{t.blog.related}</h2><ul className="grid gap-8 md:grid-cols-2">{b.more.map((s) => <li key={s}><ArticleCard a={articles.find((a) => a.slug === s)!} l={l} /></li>)}</ul></Band>
    </>
  );
}

/* ---------- blog ---------- */
export function BlogIndex({ l, pageNo, cat }: { l: Locale; pageNo: number; cat?: BlogCategory }) {
  const t = ui(l), b = t.blog;
  const list = cat ? articles.filter((a) => a.cat === cat) : articles;
  const shown = cat ? list : list.slice((pageNo - 1) * POSTS_PER_PAGE, pageNo * POSTS_PER_PAGE);
  const pageUrl = (n: number) => href(l, n === 1 ? "blog" : `blog/page/${n}`);
  const first = pageNo === 1 && !cat;
  const crumbs = [{ name: t.nav.blog, path: "blog" }, ...(cat ? [{ name: t.blogCats[cat][0] }] : pageNo > 1 ? [{ name: `${b.page} ${pageNo}` }] : [])];
  return (
    <>
      <Breadcrumbs l={l} path={cat ? `blog/category/${cat}` : first ? "blog" : `blog/page/${pageNo}`} items={crumbs} />
      <PageHead h={cat ? t.blogCats[cat][0] : first ? b.h : `${b.h}, ${b.page} ${pageNo}`} lead={cat ? t.blogCats[cat][1] : first ? b.d : undefined} />
      <div className="wrap pb-24">
        {first && (
          <section className="featured-posts mb-16"><h2 className="sr-only">{b.featured}</h2><ul className="grid gap-8 lg:grid-cols-[1.6fr_1fr_1fr]">{articles.filter((a) => a.featured).map((a, i) => <li key={a.slug}><ArticleCard a={a} l={l} big={i === 0} /></li>)}</ul></section>
        )}
        {!cat && <Filter targetId="posts" hideWhenActive=".featured-posts,.pager" items={articles.map((a) => { const e = article(l, a.slug); return { id: a.slug, cat: a.cat, text: `${e.name} ${e.title} ${e.summary} ${e.desc}` }; })} cats={blogCategoryOrder.map((c) => ({ id: c, name: t.blogCats[c][0] }))} labels={{ search: b.search, all: t.cta.all, none: b.none, count: b.results, filter: b.category }} />}
        <h2 className="h-lg mt-12">{b.allArticles}</h2>
        <div id="posts" className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {(cat ? shown : articles).map((a) => { const on = shown.includes(a); return <div key={a.slug} data-id={a.slug} className={on ? "" : "hidden"}><ArticleCard a={a} l={l} /></div>; })}
        </div>
        {!cat && (
          <nav className="pager mt-16 flex flex-wrap items-center gap-2 border-t border-ink pt-6" aria-label={b.page}>
            {pageNo > 1 && <a href={pageUrl(pageNo - 1)} rel="prev" className="link me-3">{b.prev}</a>}
            {Array.from({ length: blogPageCount }, (_, i) => i + 1).map((n) => <a key={n} href={pageUrl(n)} aria-current={n === pageNo ? "page" : undefined} className={`grid size-11 place-items-center border no-underline ${n === pageNo ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}>{n}</a>)}
            {pageNo < blogPageCount && <a href={pageUrl(pageNo + 1)} rel="next" className="link ms-3">{b.next}</a>}
          </nav>
        )}
        <nav aria-label={b.category} className="mt-14"><p className="font-semibold">{b.category}</p><ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">{blogCategoryOrder.map((c) => <li key={c}><a href={href(l, `blog/category/${c}`)} className="link">{t.blogCats[c][0]}</a></li>)}</ul></nav>
      </div>
    </>
  );
}
export function ArticleView({ l, slug, alias }: { l: Locale; slug: string; alias?: string }) {
  const t = ui(l), a = articles.find((x) => x.slug === slug)!, e = article(l, slug), r = render(l, e.body), path = `blog-details/${slug}`;
  const related = [...articles.filter((x) => x.cat === a.cat && x.slug !== slug), ...articles.filter((x) => x.cat !== a.cat)];
  const idx = articles.filter((x) => x.cat === a.cat).findIndex((x) => x.slug === slug);
  const sameCat = related.filter((x) => x.cat === a.cat);
  const pick = [...sameCat.slice(idx), ...sameCat.slice(0, idx), ...related.filter((x) => x.cat !== a.cat)].slice(0, 3);
  return (
    <>
      <Breadcrumbs l={l} path={alias ?? path} items={[{ name: t.nav.blog, path: "blog" }, { name: t.blogCats[a.cat][0], path: `blog/category/${a.cat}` }, { name: e.name }]} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BlogPosting", headline: e.h1, description: e.desc, inLanguage: l, image: `${site.url}/images/${a.img}.webp`, mainEntityOfPage: absolute(l, path), author: { "@type": "Organization", name: site.name, url: site.url }, publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/images/logo-dark.webp` } } }} />
      <header className="wrap pb-10 pt-8 md:pt-12"><h1 className="h-xl max-w-5xl !text-[clamp(2.1rem,1.5rem+2.4vw,3.7rem)]">{e.h1}</h1><p className="mt-5 max-w-2xl text-xl leading-relaxed text-soft">{e.summary}</p>{alias && <p className="mt-4"><a className="link" href={href(l, path)}>{t.guides.note}</a></p>}</header>
      <div className="wrap"><Photo l={l} id={a.img} eager className="max-h-[34rem] w-full object-cover" sizes="(min-width: 84rem) 80rem, 100vw" /></div>
      <div className="wrap grid gap-12 py-14 *:min-w-0 lg:grid-cols-[17rem_1fr] lg:gap-20">
        <aside><div className="lg:sticky lg:top-28"><Toc r={r} title={t.blog.contents} faqTitle={ui(l).product.faq} /></div></aside>
        <article><Body l={l} r={r} />{r.faq.length > 0 && <div className="mt-16"><Faq items={r.faq} title={page(l, "faq").h1} /></div>}</article>
      </div>
      <Band tone="stone"><h2 className="h-lg mb-10">{t.blog.productsTitle}</h2><ProductGrid l={l} slugs={a.products} /></Band>
      <Band><h2 className="h-lg mb-10">{t.blog.related}</h2><ul className="grid gap-8 md:grid-cols-3">{pick.map((x) => <li key={x.slug}><ArticleCard a={x} l={l} /></li>)}</ul></Band>
    </>
  );
}
export const AliasView = ({ l, slug }: { l: Locale; slug: string }) => <ArticleView l={l} slug={guideAliases[slug]} alias={slug} />;

/* ---------- plain pages and contact ---------- */
export function PageView({ l, slug }: { l: Locale; slug: string }) {
  const t = ui(l), e = page(l, slug), r = render(l, e.body), img = pages[slug].img;
  const legal = slug === "privacy-policy" || slug === "terms-conditions";
  return (
    <>
      <Breadcrumbs l={l} path={slug} items={[{ name: e.name }]} />
      {img ? <header className="wrap grid items-center gap-8 pb-14 pt-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16"><div><h1 className="h-xl">{e.h1}</h1><p className="mt-5 max-w-xl text-xl leading-relaxed text-soft">{e.summary}</p></div><Photo l={l} id={img} eager className="aspect-[4/3] w-full object-cover" /></header> : <PageHead h={e.h1} lead={e.summary} />}
      <div className="wrap grid gap-12 pb-20 *:min-w-0 lg:grid-cols-[1fr_17rem] lg:gap-20">
        <div><Body l={l} r={r} />{r.faq.length > 0 && <div className="mt-16"><Faq items={r.faq} title={page(l, "faq").h1} /></div>}</div>
        <aside className="hidden lg:block"><div className="sticky top-28"><Toc r={r} title={t.product.contents} faqTitle={ui(l).product.faq} /></div></aside>
      </div>
      {!legal && <QuoteBand l={l} />}
    </>
  );
}
export function Contact({ l }: { l: Locale }) {
  const t = ui(l), c = t.contact;
  const row = (k: string, v: React.ReactNode) => <div key={k} className="border-b border-line py-3.5"><dt className="text-sm text-soft">{k}</dt><dd className="font-medium">{v}</dd></div>;
  return (
    <>
      <Breadcrumbs l={l} path="contact" items={[{ name: t.nav.contact }]} />
      <PageHead h={c.h} lead={c.intro} />
      <div className="wrap grid gap-12 pb-24 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <QuoteForm t={c} email={site.email} whatsapp={site.whatsapp} products={categoryOrder.map((k) => ({ group: t.cats[k][0], items: products.filter((p) => p.cat === k).map((p) => ({ slug: p.slug, name: product(l, p.slug).name })) }))} />
        <aside>
          <h2 className="h-lg">{c.direct}</h2>
          <dl className="mt-5 border-t border-ink">
            {row(c.whatsapp, <a className="link" dir="ltr" href={`https://wa.me/${site.whatsapp}`} rel="noopener">{site.phoneDisplay}</a>)}
            {row(c.phone, <a className="link" dir="ltr" href={`tel:${site.phone}`}>{site.phoneDisplay}</a>)}
            {row(c.emailL, <a className="link break-all" href={`mailto:${site.email}`}>{site.email}</a>)}
            {row(c.address, <address className="not-italic" dir="ltr">{site.name}<br />{site.address.street}<br />{site.address.postal} {site.address.city}, {({ en: "Morocco", fr: "Maroc", ar: "Morocco" })[l]}</address>)}
            {row(c.hours, c.hoursV)}
            {row(c.social, <span className="flex flex-wrap gap-x-4 gap-y-1">{site.social.map(([n, u]) => <a key={n} className="link" href={u} rel="noopener">{n}</a>)}</span>)}
          </dl>
          <h2 className="h-md mt-10">{c.visitTitle}</h2><p className="mt-2 text-soft">{c.visitText}</p>
          <Photo l={l} id="workshop-pails" className="mt-8 aspect-[4/3] w-full object-cover" />
        </aside>
      </div>
    </>
  );
}
