"use client";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { useCartHydrated } from "@/components/cart/useCartHydrated";
import { RollingNumber } from "@/components/cart/RollingNumber";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { startTransitionTo } from "@/components/ui/page-transition";
import { brand } from "@/content/brand";
import { getProduct } from "@/content/menu";
import { checkout, type FulfillmentId } from "@/content/sections/checkout";
import { fill, ui } from "@/content/ui";
import { cartTotals, describeLine, lineTotal } from "@/lib/cart/pricing";
import { useCart } from "@/lib/cart/store";
import { formatMoney } from "@/lib/format";
import { isReducedMotion } from "@/lib/motion";
import { scrollToTarget } from "@/lib/smooth-scroll";
import { saveOrder } from "./order";
import styles from "./pedido.module.css";

type FieldName = keyof typeof checkout.details.fields;
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName | "payment", string>>;

const EMPTY: Values = { name: "", phone: "", street: "", district: "", complement: "" };

const AUTOCOMPLETE: Record<FieldName, string> = {
  name: "name",
  phone: "tel-national",
  street: "address-line1",
  district: "address-level3",
  complement: "address-line2",
};

export function CheckoutFlow() {
  const router = useRouter();
  const lines = useCart((s) => s.lines);
  const hydrated = useCartHydrated();
  const [step, setStep] = useState(0);
  const [fulfillment, setFulfillment] = useState<FulfillmentId>("entrega");
  const [values, setValues] = useState<Values>(EMPTY);
  const [payment, setPayment] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const previousStep = useRef(0);

  const totals = cartTotals(lines, fulfillment);
  const minOrder = brand.delivery.minOrder ?? 0;
  const missing = fulfillment === "entrega" ? Math.max(0, minOrder - totals.subtotal) : 0;
  const eta = fulfillment === "entrega" ? brand.delivery.etaMinutes : checkout.pickupEtaMinutes;

  // ao trocar de passo, o foco vai para o título do novo passo
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    heading.current?.focus({ preventScroll: true });
    scrollToTarget(0, { immediate: isReducedMotion() });
  }, [step]);

  const setField = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const focusInvalid = () => {
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"]')?.focus());
  };

  const validateDetails = () => {
    const next: Errors = {};
    const required: FieldName[] = fulfillment === "entrega" ? ["name", "phone", "street", "district"] : ["name", "phone"];
    for (const field of required) {
      const value = values[field].trim();
      const invalid =
        field === "phone" ? ![10, 11].includes(value.replace(/\D/g, "").length) : value.length < 2;
      if (invalid) next[field] = checkout.details.fields[field].error;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    if (step === 0) {
      setStep(1);
      return;
    }
    if (step === 1) {
      if (validateDetails()) setStep(2);
      else focusInvalid();
      return;
    }
    if (!payment) {
      setErrors({ payment: checkout.payment.error });
      focusInvalid();
      return;
    }
    if (missing > 0 || lines.length === 0) return;

    setSending(true);
    saveOrder({
      fulfillment,
      paymentId: payment,
      total: totals.total,
      items: lines.map((line) => ({ name: getProduct(line.productId)?.name ?? "", quantity: line.quantity })),
    });
    startTransitionTo("gota", () => {
      router.push("/pedido/confirmado");
      useCart.getState().clear();
      // a página fica montada e escondida: nada do que foi digitado permanece
      setValues(EMPTY);
      setPayment("");
      setStep(0);
      previousStep.current = 0;
      setSending(false);
    });
  };

  if (!hydrated) {
    return (
      <div className={styles.page} data-theme="papel">
        <h1 className={`t-display ${styles.title}`}>{checkout.title}</h1>
        <p className="t-mono">{checkout.loading}</p>
      </div>
    );
  }

  if (lines.length === 0 && !sending) {
    return (
      <div className={styles.page} data-theme="papel">
        <h1 className={`t-display ${styles.title}`}>{checkout.empty.title}</h1>
        <p className={styles.lead}>{checkout.empty.text}</p>
        <div>
          <Button href="/cardapio">{checkout.empty.action}</Button>
        </div>
        <p className={styles.warning}>{checkout.warning}</p>
      </div>
    );
  }

  return (
    <div className={styles.page} data-theme="papel">
      <header className={styles.header}>
        <h1 className={`t-display ${styles.title}`}>{checkout.title}</h1>
        <p className={styles.warning}>{checkout.warning}</p>
      </header>

      <ol className={styles.steps} role="list">
        {checkout.steps.map((label, index) => (
          <li
            key={label}
            aria-current={index === step ? "step" : undefined}
            data-state={index < step ? "done" : index === step ? "current" : "next"}
          >
            {index < step ? (
              <button type="button" onClick={() => setStep(index)}>
                <span aria-hidden="true">{index + 1}</span> {label}
              </button>
            ) : (
              <span>
                <span aria-hidden="true">{index + 1}</span> {label}
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className={styles.columns}>
        <form ref={form} className={styles.form} onSubmit={submit} noValidate>
          <h2 ref={heading} tabIndex={-1} className={styles.stepTitle} key={step}>
            <span className="sr-only">
              {fill(checkout.stepLabel, { n: step + 1, total: checkout.steps.length })}:{" "}
            </span>
            {[checkout.fulfillment.legend, checkout.details.legend, checkout.payment.legend][step]}
          </h2>

          {step === 0 && (
            <fieldset className={styles.choices}>
              <legend className="sr-only">{checkout.fulfillment.legend}</legend>
              {checkout.fulfillment.options.map((option) => (
                <label key={option.id} className={styles.choice}>
                  <input
                    type="radio"
                    name="fulfillment"
                    value={option.id}
                    checked={fulfillment === option.id}
                    onChange={() => setFulfillment(option.id)}
                  />
                  <strong>{option.label}</strong>
                  <span>{option.note}</span>
                </label>
              ))}
            </fieldset>
          )}

          {step === 1 && (
            <>
              <p className={styles.hint}>{checkout.details.hint}</p>
              <Field field="name" values={values} errors={errors} onChange={setField} />
              <Field field="phone" values={values} errors={errors} onChange={setField} type="tel" inputMode="tel" />
              {fulfillment === "entrega" && (
                <>
                  <Field field="street" values={values} errors={errors} onChange={setField} />
                  <Field field="district" values={values} errors={errors} onChange={setField} />
                  <Field field="complement" values={values} errors={errors} onChange={setField} required={false} />
                </>
              )}
            </>
          )}

          {step === 2 && (
            <fieldset className={styles.choices} aria-describedby={errors.payment ? "erro-pagamento" : "dica-pagamento"}>
              <legend className="sr-only">{checkout.payment.legend}</legend>
              <p id="dica-pagamento" className={styles.hint}>
                {checkout.payment.hint}
              </p>
              {checkout.paymentMethods.map((method) => (
                <label key={method.id} className={styles.choice}>
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={payment === method.id}
                    data-invalid={errors.payment ? "true" : undefined}
                    onChange={() => {
                      setPayment(method.id);
                      setErrors({});
                    }}
                  />
                  <strong>{method.label}</strong>
                  <span>{method.note}</span>
                </label>
              ))}
              {errors.payment && (
                <p id="erro-pagamento" className={styles.error} role="alert">
                  {errors.payment}
                </p>
              )}
            </fieldset>
          )}

          {missing > 0 && (
            <p className={styles.min} role="status">
              {fill(checkout.minOrder, { min: formatMoney(minOrder), missing: formatMoney(missing) })}{" "}
              {checkout.minOrderFix}
            </p>
          )}

          <div className={styles.actions}>
            {step > 0 && (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                {checkout.actions.back}
              </Button>
            )}
            <Button type="submit" size="lg" disabled={sending || (step === 2 && missing > 0)}>
              {sending
                ? checkout.actions.sending
                : step < 2
                  ? checkout.actions.next
                  : fill(checkout.actions.submit, { price: formatMoney(totals.total) })}
            </Button>
          </div>
        </form>

        <aside className={styles.summary} aria-labelledby="resumo-titulo">
          <h2 id="resumo-titulo" className={styles.summaryTitle}>
            {checkout.summary.title}
          </h2>
          <ul role="list">
            {lines.map((line) => {
              const details = describeLine(line);
              return (
                <li key={line.lineId}>
                  <span>
                    {line.quantity}× {getProduct(line.productId)?.name}
                    {details.length > 0 && <small>{details.join(" · ")}</small>}
                  </span>
                  <span>{formatMoney(lineTotal(line))}</span>
                </li>
              );
            })}
          </ul>
          <dl>
            <div>
              <dt>{ui.cart.subtotal}</dt>
              <dd>{formatMoney(totals.subtotal)}</dd>
            </div>
            <div>
              <dt>{fulfillment === "entrega" ? ui.cart.deliveryFee : checkout.summary.pickup}</dt>
              <dd>{fulfillment === "entrega" ? formatMoney(totals.deliveryFee) : checkout.summary.free}</dd>
            </div>
            <div className={styles.total}>
              <dt>{ui.cart.total}</dt>
              <dd>
                <RollingNumber value={formatMoney(totals.total)} />
              </dd>
            </div>
            <div>
              <dt>{checkout.summary.eta}</dt>
              <dd>{fill(checkout.summary.etaValue, { min: eta[0], max: eta[1] })}</dd>
            </div>
          </dl>
          <button type="button" className={styles.edit} onClick={() => useCart.getState().open()}>
            {checkout.summary.edit}
          </button>
          <TransitionLink href="/cardapio" className={styles.edit}>
            {ui.cart.browse}
          </TransitionLink>
        </aside>
      </div>
    </div>
  );
}

function Field({
  field,
  values,
  errors,
  onChange,
  required = true,
  ...input
}: {
  field: FieldName;
  values: Values;
  errors: Errors;
  onChange: (field: FieldName, value: string) => void;
  required?: boolean;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange">) {
  const id = useId();
  const content = checkout.details.fields[field];
  const error = errors[field];
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{content.label}</label>
      <input
        {...input}
        id={id}
        name={field}
        value={values[field]}
        placeholder={content.placeholder}
        autoComplete={AUTOCOMPLETE[field]}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-erro` : undefined}
        onChange={(event) => onChange(field, event.target.value)}
      />
      {error && (
        <p id={`${id}-erro`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
