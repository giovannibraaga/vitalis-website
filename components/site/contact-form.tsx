"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "@/app/contato/actions";

const initialState: ContactFormState = {
  status: "idle",
  message: "",
};

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContactForm, initialState);

  return (
    <form action={action} className="space-y-4 rounded-[28px] border border-[#d6e1f0] bg-white p-6 shadow-[0_16px_32px_rgba(18,56,96,0.08)]">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#54708a]">
            Nome
          </span>
          <input
            type="text"
            name="name"
            required
            className="w-full rounded-2xl border border-[#d6e1f0] bg-[#f9fbff] px-4 py-3 text-base text-[#10324c] outline-none focus:border-[#1565d8]"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#54708a]">
            E-mail
          </span>
          <input
            type="email"
            name="email"
            required
            className="w-full rounded-2xl border border-[#d6e1f0] bg-[#f9fbff] px-4 py-3 text-base text-[#10324c] outline-none focus:border-[#1565d8]"
          />
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#54708a]">
          Assunto
        </span>
        <input
          type="text"
          name="subject"
          required
          className="w-full rounded-2xl border border-[#d6e1f0] bg-[#f9fbff] px-4 py-3 text-base text-[#10324c] outline-none focus:border-[#1565d8]"
        />
      </label>

      <label className="space-y-2">
        <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-[#54708a]">
          Mensagem
        </span>
        <textarea
          name="message"
          required
          rows={6}
          className="w-full resize-none rounded-2xl border border-[#d6e1f0] bg-[#f9fbff] px-4 py-3 text-base text-[#10324c] outline-none focus:border-[#1565d8]"
        />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-full bg-[linear-gradient(161deg,#1565d8_0%,#0e78df_100%)] px-6 py-4 text-[15px] font-extrabold text-white shadow-[0_10px_22px_rgba(22,103,215,0.28)] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending ? "Enviando..." : "Enviar mensagem"}
        </button>
        <p
          aria-live="polite"
          className={`text-sm ${
            state.status === "error" ? "text-[#b42318]" : "text-[#54708a]"
          }`}
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
