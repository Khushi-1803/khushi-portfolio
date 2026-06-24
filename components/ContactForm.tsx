"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import toast from "react-hot-toast";
import { Send } from "lucide-react";
import { sendContactEmail } from "@/app/actions";
import { Magnet } from "@/components/Magnet";

const initialState = {
  ok: false,
  message: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Magnet>
      <button
        type="submit"
        disabled={pending}
        className="group inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-full bg-volt px-6 py-4 text-sm font-semibold uppercase tracking-[.16em] text-carbon transition hover:bg-bone disabled:opacity-60 sm:w-auto sm:px-8 sm:tracking-[.2em]"
      >
        <Send size={18} className="transition group-hover:translate-x-1" />
        {pending ? "Sending" : "Submit"}
      </button>
    </Magnet>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(sendContactEmail, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state.message) return;
    if (state.ok) {
      toast.success(state.message);
      formRef.current?.reset();
    } else {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="grid w-full gap-4">
      <input className="hidden" type="text" name="company" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 md:grid-cols-2">
        <input
          required
          name="name"
          autoComplete="name"
          placeholder="Name"
          className="glass min-h-11 w-full rounded-[8px] px-5 py-4 text-bone outline-none transition focus:border-volt/60"
        />
        <input
          required
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email"
          className="glass min-h-11 w-full rounded-[8px] px-5 py-4 text-bone outline-none transition focus:border-volt/60"
        />
      </div>
      <input
        required
        name="subject"
        placeholder="Subject"
        className="glass min-h-11 w-full rounded-[8px] px-5 py-4 text-bone outline-none transition focus:border-volt/60"
      />
      <textarea
        required
        name="message"
        rows={6}
        placeholder="Message"
        className="glass min-h-44 w-full resize-none rounded-[8px] px-5 py-4 text-bone outline-none transition focus:border-volt/60"
      />
      <div className="pt-4">
        <SubmitButton />
      </div>
    </form>
  );
}
