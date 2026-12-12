"use client";
/**
 * Detalhe do produto com personalização. Dono: S3.
 *
 * Serve para qualquer Product (burgers, acompanhamentos, bebidas, pizzas): cada bloco só
 * aparece quando o produto tem os dados. Usado pela página /cardapio/[slug] e pelo painel.
 */
import { useId, useRef, useState } from "react";
import type { FormEvent, PointerEvent as ReactPointerEvent } from "react";
import { useAddToCart } from "@/components/cart/useAddToCart";
import { Media } from "@/components/media/Media";
import { Button } from "@/components/ui/Button";
import { productDetail as copy } from "@/content/sections/showcase";
import type { OptionGroup, Product } from "@/content/types";
import { fill, ui } from "@/content/ui";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { unitPrice } from "@/lib/cart/pricing";
import { MAX_QUANTITY, useCart } from "@/lib/cart/store";
import { formatMoney } from "@/lib/format";
import { defaultSelections } from "./defaults";
import styles from "./ProductDetail.module.css";

const DEFAULT_ADDON_MAX = 5;

interface ProductDetailProps {
  product: Product;
  variant?: "page" | "modal";
  /** no painel: fecha e abre a comanda */
  onSeeCart?: () => void;
}

export function ProductDetail({ product, variant = "page", onSeeCart }: ProductDetailProps) {
  const isModal = variant === "modal";
  const uid = useId();
  // o recorte mostra o lanche inteiro em qualquer proporção de tela
  // recorte: inteiro, centrado, sobre a cor do tema. Foto: preenche o quadro respeitando o `focal`.
  const main = product.cutout ? { ...product.cutout, cutout: true } : product.image;
  const photos = [main, ...(product.gallery ?? [])].map((photo) => (photo.cutout ? { ...photo, focal: undefined } : photo));

  const [active, setActive] = useState(0);
  const [selections, setSelections] = useState(() => defaultSelections(product.optionGroups));
  const [removed, setRemoved] = useState<string[]>([]);
  const [addons, setAddons] = useState<Record<string, number>>({});
  const [notes, setNotes] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [invalid, setInvalid] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const photoRef = useRef<HTMLDivElement>(null);
  const groupRefs = useRef<Record<string, HTMLFieldSetElement | null>>({});
  const addToCart = useAddToCart();
  const openCart = useCart((s) => s.open);

  const total = unitPrice(product, { selections, addons }) * quantity;
  const unavailable = product.available === false;
  const Title = isModal ? "h2" : "h1";

  const choose = (group: OptionGroup, choiceId: string, checked: boolean) => {
    setInvalid(null);
    setAdded(false);
    setSelections((current) => {
      const chosen = current[group.id] ?? [];
      if (group.type === "single") return { ...current, [group.id]: [choiceId] };
      if (!checked) return { ...current, [group.id]: chosen.filter((id) => id !== choiceId) };
      if (group.max && chosen.length >= group.max) return current;
      return { ...current, [group.id]: [...chosen, choiceId] };
    });
  };

  const setAddon = (id: string, value: number) => {
    setAdded(false);
    setAddons((current) => ({ ...current, [id]: value }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const missing = (product.optionGroups ?? []).find((g) => g.required && !(selections[g.id]?.length > 0));
    if (missing) {
      setInvalid(missing.id);
      const fieldset = groupRefs.current[missing.id];
      fieldset?.scrollIntoView({ block: "center", behavior: "auto" });
      fieldset?.querySelector("input")?.focus({ preventScroll: true });
      return;
    }
    addToCart(
      {
        productId: product.id,
        quantity,
        selections: Object.fromEntries(Object.entries(selections).filter(([, v]) => v.length > 0)),
        addons: Object.fromEntries(Object.entries(addons).filter(([, v]) => v > 0)),
        removed,
        notes,
      },
      { source: photoRef.current },
    );
    setAdded(true);
  };

  // lupa: o ponto sob o cursor vira o centro do zoom
  const zoom = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const r = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--zx", `${((event.clientX - r.left) / r.width) * 100}%`);
    event.currentTarget.style.setProperty("--zy", `${((event.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <article className={styles.detail} data-variant={variant} data-theme={product.theme ?? "papel"}>
      <div className={styles.media}>
          <div ref={photoRef} className={styles.stage} data-detail-photo="" onPointerMove={zoom}>
            {photos.map((photo, index) => (
              <Media
                key={index}
                asset={index === active ? photo : { ...photo, alt: "" }}
                sizes="(min-width: 1024px) 50vw, 100vw"
                fill
                preload={!isModal && index === 0}
                className={`${index === active ? styles.photoOn : styles.photo} ${photo.cutout ? styles.cutout : ""}`}
              />
            ))}
          </div>
        {photos.length > 1 && (
          <div className={styles.thumbs} role="group" aria-label={fill(copy.galleryLabel, { name: product.name })} data-fade="">
            {photos.map((photo, index) => (
              <button
                key={index}
                type="button"
                className={styles.thumb}
                aria-pressed={index === active}
                aria-label={`${fill(copy.galleryItem, { n: index + 1 })}: ${photo.alt}`}
                onClick={() => setActive(index)}
              >
                <Media asset={{ ...photo, alt: "" }} sizes="80px" fill className={photo.cutout ? styles.thumbCutout : undefined} />
              </button>
            ))}
          </div>
        )}
      </div>

      <form className={styles.info} onSubmit={submit} noValidate data-fade="">
        <div className={styles.scroll} data-lenis-prevent={isModal ? "" : undefined}>
          {!isModal && (
            <TransitionLink href="/cardapio" className={styles.back}>
              {ui.product.back}
            </TransitionLink>
          )}
          <header className={styles.head}>
            {product.badges?.length ? (
              <ul role="list" className={styles.badges}>
                {product.badges.map((badge) => (
                  <li key={badge}>{badge}</li>
                ))}
              </ul>
            ) : null}
            <Title id={`detalhe-${product.id}`} className={`t-display ${styles.name}`}>
              {product.name}
            </Title>
            <p className={`t-serif ${styles.tagline}`}>{product.tagline}</p>
            <p className={styles.description}>{product.description}</p>
          </header>

          {product.ingredients.length > 0 && (
            <section className={styles.block}>
              <h3 className={styles.blockTitle}>{ui.product.ingredients}</h3>
              <p className={styles.ingredients}>{product.ingredients.join(" · ")}</p>
              {product.highlights.length > 0 && (
                <ul role="list" className={styles.highlights}>
                  {product.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {product.optionGroups?.map((group) => (
            <fieldset
              key={group.id}
              ref={(el) => {
                groupRefs.current[group.id] = el;
              }}
              className={styles.block}
              aria-describedby={invalid === group.id ? `${uid}-${group.id}-erro` : undefined}
              data-invalid={invalid === group.id ? "" : undefined}
            >
              <legend className={styles.blockTitle}>
                {group.label}
                <span className={styles.rule}>
                  {group.required ? copy.required : copy.optional}
                  {group.type === "multiple" && group.max ? ` · ${fill(copy.upTo, { n: group.max })}` : ""}
                </span>
              </legend>
              <div className={styles.choices}>
                {group.choices.map((choice) => {
                  const chosen = selections[group.id] ?? [];
                  const checked = chosen.includes(choice.id);
                  return (
                    <label key={choice.id} className={styles.chip}>
                      <input
                        type={group.type === "single" ? "radio" : "checkbox"}
                        name={`${uid}-${group.id}`}
                        checked={checked}
                        required={group.required && group.type === "single"}
                        disabled={!checked && group.type === "multiple" && !!group.max && chosen.length >= group.max}
                        onChange={(e) => choose(group, choice.id, e.target.checked)}
                      />
                      <span>
                        {choice.label}
                        {choice.priceDelta ? <em>{fill(copy.addonPrice, { price: formatMoney(choice.priceDelta) })}</em> : null}
                      </span>
                    </label>
                  );
                })}
              </div>
              {invalid === group.id && (
                <p id={`${uid}-${group.id}-erro`} className={styles.error} role="alert">
                  {fill(copy.requiredError, { name: group.label })}
                </p>
              )}
            </fieldset>
          ))}

          {product.removable?.length ? (
            <fieldset className={styles.block}>
              <legend className={styles.blockTitle}>{copy.removeTitle}</legend>
              <div className={styles.choices}>
                {product.removable.map((item) => (
                  <label key={item} className={`${styles.chip} ${styles.remove}`}>
                    <input
                      type="checkbox"
                      checked={removed.includes(item)}
                      onChange={(e) => {
                        setAdded(false);
                        setRemoved((current) => (e.target.checked ? [...current, item] : current.filter((i) => i !== item)));
                      }}
                    />
                    <span>{fill(copy.removeItem, { name: item })}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}

          {product.addons?.length ? (
            <fieldset className={styles.block}>
              <legend className={styles.blockTitle}>{copy.addonsTitle}</legend>
              <ul role="list" className={styles.addons}>
                {product.addons.map((addon) => {
                  const qty = addons[addon.id] ?? 0;
                  const max = addon.max ?? DEFAULT_ADDON_MAX;
                  return (
                    <li key={addon.id} data-on={qty > 0 ? "" : undefined}>
                      <span className={styles.addonName}>
                        {addon.label}
                        <span className={styles.addonPrice}>
                          {fill(copy.addonPrice, { price: formatMoney(addon.price) })} · {fill(copy.upTo, { n: max })}
                        </span>
                      </span>
                      <span className={styles.stepper}>
                        <button
                          type="button"
                          disabled={qty === 0}
                          onClick={() => setAddon(addon.id, qty - 1)}
                          aria-label={fill(copy.addonLess, { name: addon.label })}
                        >
                          −
                        </button>
                        <output aria-live="polite">{qty}</output>
                        <button
                          type="button"
                          disabled={qty >= max}
                          onClick={() => setAddon(addon.id, qty + 1)}
                          aria-label={fill(copy.addonMore, { name: addon.label })}
                        >
                          +
                        </button>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          ) : null}

          <div className={styles.block}>
            <label className={styles.blockTitle} htmlFor={`${uid}-obs`}>
              {copy.notesTitle}
              <span className={styles.rule}>{copy.optional}</span>
            </label>
            <textarea
              id={`${uid}-obs`}
              className={styles.notes}
              rows={2}
              maxLength={copy.notesMax}
              placeholder={copy.notesPlaceholder}
              value={notes}
              onChange={(e) => {
                setAdded(false);
                setNotes(e.target.value);
              }}
              aria-describedby={`${uid}-conta`}
            />
            <p id={`${uid}-conta`} className={styles.count}>
              {fill(copy.notesCount, { n: notes.length, max: copy.notesMax })}
            </p>
          </div>
          <p className={styles.demo}>{copy.demo}</p>
        </div>

        <div className={styles.buy}>
          <div className={styles.stepper} role="group" aria-label={ui.product.quantity}>
            <button
              type="button"
              disabled={quantity <= 1}
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label={ui.cart.decrease}
            >
              −
            </button>
            <output aria-live="polite">{quantity}</output>
            <button
              type="button"
              disabled={quantity >= MAX_QUANTITY}
              onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
              aria-label={ui.cart.increase}
            >
              +
            </button>
          </div>
          <Button size="lg" type="submit" className={styles.add} disabled={unavailable}>
            {fill(ui.product.addWithPrice, { price: formatMoney(total) })}
          </Button>
          {added && (
            <button type="button" className={styles.seeCart} onClick={onSeeCart ?? openCart}>
              {copy.seeCart}
            </button>
          )}
        </div>
      </form>
    </article>
  );
}
