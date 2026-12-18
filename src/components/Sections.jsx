import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ARCHIVE, CONTACT, PROFILE, SKILLS, SOCIALS, WRITING } from "../content";
import { Rule } from "./ui";

const wrap = "mx-auto max-w-6xl px-5 md:px-10";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface py-24 md:py-36">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16`}>
        <figure className="max-w-56">
          <img
            src="/assets/1.jpg"
            alt="Priyansh Shrivastava"
            width="400"
            height="400"
            className="aspect-[4/5] w-full object-cover grayscale contrast-[1.05]"
          />
        </figure>

        <div>
          <h2 id="about-title" className="text-5xl leading-[0.95] tracking-[-0.02em] md:text-6xl">
            Engineer with a designer’s habits
          </h2>
          <div className="mt-8 max-w-[58ch] space-y-5 text-lg">
            {PROFILE.about.map((p) => <p key={p}>{p}</p>)}
          </div>

          <dl className="mt-14">
            {SKILLS.map((g, i) => (
              <div key={g.group}>
                <Rule delay={i * 0.06} />
                <div className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                  <dt className="text-sm text-muted">{g.group}</dt>
                  <dd>{g.items.join(", ")}</dd>
                </div>
              </div>
            ))}
            <Rule />
          </dl>
        </div>
      </div>
    </section>
  );
}

function ListRow({ href, title, children, aside }) {
  return (
    <li>
      <Rule />
      <div className="grid gap-x-8 gap-y-2 py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:items-baseline">
        <h3 className="text-2xl leading-tight tracking-[-0.01em] md:text-[1.75rem]">
          <a href={href} target="_blank" rel="noreferrer" className="draw-link">{title}</a>
        </h3>
        <p className="text-muted">{children}</p>
        {aside && <p className="text-sm text-muted md:text-right">{aside}</p>}
      </div>
    </li>
  );
}

export function Archive() {
  return (
    <section id="archive" aria-labelledby="archive-title" className={`${wrap} py-24 md:py-36`}>
      <h2 id="archive-title" className="mb-10 text-5xl leading-[0.95] tracking-[-0.02em] md:mb-14 md:text-6xl">
        Earlier work
      </h2>
      <ul>
        {ARCHIVE.map((p) => (
          <ListRow
            key={p.name}
            href={p.live}
            title={p.name}
            aside={<><a href={p.github} target="_blank" rel="noreferrer" className="rule-link">Source</a>, <span className="tabular-nums">{p.year}</span></>}
          >
            {p.description}
          </ListRow>
        ))}
      </ul>
      <Rule />
    </section>
  );
}

export function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-title" className={`${wrap} pb-24 md:pb-36`}>
      <h2 id="writing-title" className="mb-10 text-5xl leading-[0.95] tracking-[-0.02em] md:mb-14 md:text-6xl">
        Writing
      </h2>
      <ul>
        {WRITING.map((w) => (
          <ListRow key={w.href} href={w.href} title={w.title}>{w.description}</ListRow>
        ))}
      </ul>
      <Rule />
      <p className="mt-6 text-sm text-muted">
        More on <a href="https://priyanshshrivastava.hashnode.dev/" target="_blank" rel="noreferrer" className="rule-link">Hashnode</a>.
      </p>
    </section>
  );
}

const FIELD = "relative block";
const LABEL = "mb-1 block text-sm opacity-70";

function ContactForm() {
  const [state, setState] = useState({ status: "idle" });
  const sending = state.status === "sending";

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `That didn’t send. Write to ${PROFILE.email} instead.`);
      form.reset();
      setState({ status: "sent", email: data.email });
    } catch (err) {
      setState({ status: "error", error: err.message || `That didn’t send. Write to ${PROFILE.email} instead.` });
    }
  };

  if (state.status === "sent") {
    return (
      <div role="status" className="border-t border-bg/30 pt-8">
        <p className="font-display text-3xl leading-tight">Sent. Thank you.</p>
        <p className="mt-3 opacity-70">I’ll reply to {state.email}.</p>
        <button type="button" onClick={() => setState({ status: "idle" })} className="draw-link mt-6 text-sm">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-8 sm:grid-cols-2" aria-describedby="form-status">
      <label className={FIELD}>
        <span className={LABEL}>Your name</span>
        <input name="name" required maxLength={100} autoComplete="name" disabled={sending} className="field" />
        <span className="field-line" aria-hidden="true" />
      </label>
      <label className={FIELD}>
        <span className={LABEL}>Email</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" disabled={sending} className="field" />
        <span className="field-line" aria-hidden="true" />
      </label>
      <label className={`${FIELD} sm:col-span-2`}>
        <span className={LABEL}>What’s it about</span>
        <select name="kind" disabled={sending} className="field pr-8" defaultValue={CONTACT.kinds[0]}>
          {CONTACT.kinds.map((k) => <option key={k}>{k}</option>)}
        </select>
        <ChevronDown aria-hidden="true" size={16} strokeWidth={1.5} className="pointer-events-none absolute bottom-3 right-0 opacity-60" />
        <span className="field-line" aria-hidden="true" />
      </label>
      <label className={`${FIELD} sm:col-span-2`}>
        <span className={LABEL}>Message</span>
        <textarea name="message" required rows={4} maxLength={5000} disabled={sending} className="field resize-y" placeholder="A few lines is plenty." />
        <span className="field-line" aria-hidden="true" />
      </label>
      {/* Honeypot: hidden from people and screen readers, filled by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />

      <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="bg-bg px-6 py-3.5 text-[15px] font-medium text-fg transition-opacity hover:opacity-85 active:opacity-75 disabled:cursor-wait disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
        <p id="form-status" role="status" aria-live="polite" className="min-h-[1lh] text-sm">
          {state.status === "error" && <span className="font-medium">{state.error}</span>}
        </p>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <div className="relative isolate bg-fg text-bg">
      <span aria-hidden="true" className="drafting-grid [--grid-reach:ellipse_55%_75%_at_20%_35%]" />
      <section id="contact" aria-labelledby="contact-title" className={`${wrap} pb-20 pt-24 md:pb-28 md:pt-36`}>
        <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div>
            <h2 id="contact-title" className="max-w-[12ch] text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.95] tracking-[-0.025em]">
              {CONTACT.heading}
            </h2>
            <p className="mt-8 max-w-[40ch] text-lg opacity-75">{CONTACT.lede}</p>
            <p className="mt-10 text-sm opacity-70">Or write directly</p>
            <p className="mt-1 font-display text-[clamp(1.35rem,2.6vw,2rem)]">
              <a href={`mailto:${PROFILE.email}`} className="draw-link">{PROFILE.email}</a>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className={`${wrap} pb-10`}>
        <div className="grid gap-6 border-t border-bg/20 pt-6 text-sm md:grid-cols-[minmax(0,1fr)_auto]">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="draw-link">{s.label}</a>
              </li>
            ))}
            <li>
              <a href={PROFILE.resume} target="_blank" rel="noreferrer" className="draw-link">Resume</a>
            </li>
          </ul>
          <p className="opacity-70">
            © {new Date().getFullYear()} {PROFILE.name}, {PROFILE.location}. Set in Newsreader and Geist.
          </p>
        </div>
      </footer>
    </div>
  );
}
