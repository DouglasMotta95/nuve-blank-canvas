import { Link } from "@tanstack/react-router";
import { brl, installments } from "@/lib/format";
import { coverOf, priceOf, type Product } from "@/lib/catalog";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const cover = coverOf(product);
  const price = priceOf(product);
  const description = compact
    ? product.short_description ?? product.tagline ?? product.description ?? `Conheça o ${product.name}.`
    : product.tagline;

  return (
    <Link
      to="/produto/$slug"
      params={{ slug: product.slug }}
      className="group flex min-w-0 flex-col border border-border/70 bg-card transition-shadow hover:shadow-[0_18px_50px_-30px_rgba(60,30,20,0.5)]"
    >
      <div className={compact
        ? "flex min-h-[240px] items-center justify-center overflow-hidden bg-cream p-3 sm:min-h-[260px] xl:min-h-[280px]"
        : "flex min-h-[360px] items-center justify-center overflow-hidden bg-cream p-3 sm:min-h-[420px] sm:p-4 lg:min-h-[460px]"}>
        {cover && (
          <img
            key={cover.url}
            src={cover.url}
            alt={cover.alt ?? product.name}
            loading="lazy"
            decoding="async"
            sizes={compact ? "(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw" : undefined}
            className={compact
              ? "block max-h-[250px] max-w-full object-contain object-center"
              : "block max-h-[440px] max-w-full object-contain object-center transition-transform duration-700 group-hover:scale-[1.02]"}
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl leading-tight text-ink">{product.name}</h3>
        <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-ash">{description}</p>
        {!compact && product.benefits.length > 0 && (
          <ul className="mt-3 space-y-1 text-[13px] text-ash">
            {product.benefits.slice(0, 3).map((b) => <li key={b} className="flex gap-2"><span className="text-champagne">✦</span>{b}</li>)}
          </ul>
        )}
        <div className="mt-4 flex-1" />
        {product.sale_price_cents && product.sale_price_cents > 0 && product.sale_price_cents < product.price_cents ? <p className="text-xs text-ash line-through">{brl(product.price_cents)}</p> : null}
        <p className="font-display text-3xl text-ink">{brl(price)}</p>
        <p className="text-[11px] text-ash">{installments(price)}</p>
        <span className="mt-4 inline-flex min-h-12 items-center justify-center bg-clay px-6 text-[11px] uppercase tracking-[0.22em] text-ivory transition-opacity group-hover:opacity-90">
          Comprar agora
        </span>
      </div>
    </Link>
  );
}
