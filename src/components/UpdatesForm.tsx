"use client";

import { useState, type FormEvent } from "react";

/*
 * "Want cohort dates and program updates?" (the Updates section above the
 * FAQ). Same fields as the live page: name, e-mail, phone and consent.
 * TODO: send the details to the lead endpoint. Until then nothing leaves the
 * page; submitting only shows the thank-you message.
 */

const field =
  "h-12 w-full rounded-[4px] border border-line bg-white px-4 text-[15px] text-ink outline-none transition-colors placeholder:text-ink/40 hover:border-ink/25 focus:border-ink/60";

export default function UpdatesForm() {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <p
        role="status"
        className="mx-auto mt-7 max-w-[560px] rounded-[4px] border border-line bg-white p-5 text-center text-[16px] leading-relaxed text-ink"
      >
        Thanks! We&apos;ll send cohort dates and program updates your way.
      </p>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="mt-7 grid gap-2.5 min-[600px]:grid-cols-3 min-[960px]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
    >
      <label className="sr-only" htmlFor="upd-name">
        Name
      </label>
      <input id="upd-name" name="name" type="text" autoComplete="name" placeholder="Name" className={field} />
      <label className="sr-only" htmlFor="upd-email">
        E-mail
      </label>
      <input
        id="upd-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="E-mail"
        required
        className={field}
      />
      <label className="sr-only" htmlFor="upd-phone">
        Phone number
      </label>
      <input
        id="upd-phone"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="Phone number"
        required
        className={field}
      />
      <label className="mt-1 flex cursor-pointer items-center gap-3 text-[14px] text-body min-[600px]:order-last min-[600px]:col-span-full min-[600px]:justify-center">
        <input type="checkbox" name="consent" required className="size-4 shrink-0 cursor-pointer accent-[#e6161f]" />
        <span>
          I agree with the{" "}
          <a
            href="https://sot.upgrad.com/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline decoration-ink/30 underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            privacy statement
          </a>
        </span>
      </label>
      <button
        type="submit"
        className="btn btn-rim btn-dark min-h-12 w-full px-6 min-[600px]:col-span-full min-[960px]:col-span-1"
      >
        Get the updates
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </button>
    </form>
  );
}
