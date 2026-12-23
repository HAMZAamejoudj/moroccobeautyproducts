"use client";
import { useEffect, useRef, useState } from "react";
import type { UI } from "@/lib/i18n";

type T = UI["contact"];
type Fields = "topic" | "name" | "company" | "country" | "email" | "product" | "qty" | "needs" | "pl";
const empty: Record<Fields, string> = { topic: "quote", name: "", company: "", country: "", email: "", product: "", qty: "", needs: "", pl: "" };
const required: Fields[] = ["name", "country", "email", "product", "qty"];

/** Submits the wholesale enquiry via Web3Forms, with WhatsApp / email fallback. */
export default function QuoteForm({ t, products, email, whatsapp }: { t: T; products: { group: string; items: { slug: string; name: string }[] }[]; email: string; whatsapp: string }) {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Fields, string>>>({});
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [botcheck, setBotcheck] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const slug = q.get("product"), topic = q.get("topic");
    const name = products.flatMap((g) => g.items).find((i) => i.slug === slug)?.name;
    // Prefill from the link of the product page once the static page is in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setV((o) => ({ ...o, product: name ?? o.product, topic: topic && topic in t.topics ? topic : o.topic }));
  }, [products, t.topics]);

  const set = (k: Fields) => (e: { target: { value: string } }) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); if (sent) setSent(false); if (sendError) setSendError(false); };
  const line = (label: string, value: string) => (value.trim() ? `${label}: ${value.trim()}\n` : "");
  const message =
    `${t.greeting}: ${t.topics[v.topic as keyof T["topics"]]}\n\n` + line(t.name, v.name) + line(t.company, v.company) + line(t.country, v.country) + line(t.email, v.email) +
    line(t.product, v.product) + line(t.qty, v.qty) + line(t.needs, v.needs) + line(t.pl, v.pl);

  const check = () => {
    const e: typeof errors = {};
    for (const k of required) if (!v[k].trim()) e[k] = t.errReq;
    if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = t.errMail;
    setErrors(e);
    const first = required.find((k) => e[k]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    return !first;
  };
  const submitWeb3Forms = async () => {
    if (!check()) return;
    setSending(true);
    setSendError(false);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `${t.subject}: ${v.product || t.topics[v.topic as keyof T["topics"]]}`,
          from_name: v.name,
          email: v.email,
          topic: t.topics[v.topic as keyof T["topics"]],
          company: v.company,
          country: v.country,
          product: v.product,
          quantity: v.qty,
          requirements: v.needs,
          private_label: v.pl,
          message,
          botcheck,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSent(true);
        setOpened(false);
      } else {
        setSendError(true);
      }
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  };
  const go = (how: "wa" | "mail") => {
    if (!check()) return;
    if (how === "wa") window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    else window.location.href = `mailto:${email}?subject=${encodeURIComponent(`${t.subject}: ${v.product}`)}&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`;
    setOpened(true);
  };

  const wrap = (k: Fields, label: string, control: React.ReactNode, hint?: string) => (
    <div className={k === "needs" || k === "pl" || k === "topic" ? "sm:col-span-2" : ""}>
      <label htmlFor={`f-${k}`} className="mb-1.5 block font-semibold">{label}{!required.includes(k) && k !== "topic" && <span className="font-normal text-soft"> ({t.optional})</span>}</label>
      {control}
      {hint && <p id={`h-${k}`} className="mt-1 text-sm text-soft">{hint}</p>}
      {errors[k] && <p id={`e-${k}`} className="mt-1 text-sm font-semibold text-[#b3161b]">{errors[k]}</p>}
    </div>
  );
  const attrs = (k: Fields, hint?: boolean) => ({
    id: `f-${k}`, name: k, value: v[k], onChange: set(k), className: "field", required: required.includes(k), "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": [errors[k] && `e-${k}`, hint && `h-${k}`].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form ref={form} noValidate onSubmit={(e) => { e.preventDefault(); void submitWeb3Forms(); }} className="border border-line p-5 md:p-8">
      <input type="checkbox" name="botcheck" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <h2 className="h-lg">{t.formTitle}</h2>
      <p className="mt-3 text-soft">{t.how}</p>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {wrap("topic", t.topic, <select {...attrs("topic")}>{Object.entries(t.topics).map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>)}
        {wrap("name", t.name, <input {...attrs("name")} autoComplete="name" />)}
        {wrap("company", t.company, <input {...attrs("company")} autoComplete="organization" />)}
        {wrap("country", t.country, <input {...attrs("country")} autoComplete="country-name" />)}
        {wrap("email", t.email, <input {...attrs("email")} type="email" dir="ltr" autoComplete="email" />)}
        {wrap("product", t.product, (
          <select {...attrs("product")}>
            <option value="">{t.choose}</option>
            <option>{t.several}</option>
            {products.map((g) => <optgroup key={g.group} label={g.group}>{g.items.map((i) => <option key={i.slug}>{i.name}</option>)}</optgroup>)}
            <option>{t.other}</option>
          </select>
        ))}
        {wrap("qty", t.qty, <input {...attrs("qty", true)} />, t.qtyHint)}
        {wrap("needs", t.needs, <textarea {...attrs("needs", true)} rows={3} />, t.needsHint)}
        {wrap("pl", t.pl, <textarea {...attrs("pl", true)} rows={2} />, t.plHint)}
      </div>
      {Object.values(errors).some(Boolean) && <p role="alert" className="mt-5 font-semibold text-[#b3161b]">{t.errTop}</p>}
      {sendError && <p role="alert" className="mt-5 font-semibold text-[#b3161b]">{t.sendErr}</p>}
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div><button type="submit" disabled={sending} className="btn btn-main w-full cursor-pointer disabled:opacity-60">{sending ? t.sending : t.send}</button><p className="mt-2 text-sm text-soft">{t.sendNote}</p></div>
        <div><button type="button" onClick={() => go("wa")} className="btn btn-line w-full cursor-pointer">{t.wa}</button><p className="mt-2 text-sm text-soft">{t.waNote}</p></div>
      </div>
      {(sent || opened) && (
        <div role="status" className="mt-7 border-t border-line pt-6">
          <p className={sent ? "font-semibold text-ink" : undefined}>{sent ? t.sent : t.opened}</p>
          <p className="mt-4 font-semibold">{t.preview}</p>
          <pre className="mt-2 whitespace-pre-wrap bg-stone p-4 font-sans text-[0.98rem]">{message}</pre>
          <button type="button" className="btn btn-line mt-3 cursor-pointer" onClick={() => navigator.clipboard?.writeText(message).then(() => setCopied(true), () => undefined)}>{copied ? t.copied : t.copy}</button>
        </div>
      )}
    </form>
  );
}
