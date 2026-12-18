"use client";

import { useActionState, useEffect, useRef } from "react";
import { requestDemo } from "@/app/actions";
import {
  checkDemoValues,
  maxLengths,
  notSent,
  readDemoValues,
  trapField,
  type DemoField,
  type DemoState,
} from "@/lib/demo";
import styles from "./DemoForm.module.css";

async function submit(_previous: DemoState, formData: FormData): Promise<DemoState> {
  const values = readDemoValues(formData);
  const problem = checkDemoValues(values);
  if (problem) return problem;

  try {
    return await requestDemo(formData);
  } catch {
    // The visitor is offline, or the server couldn't be reached.
    return notSent(values, "Please check your connection and try again.");
  }
}

export default function DemoForm() {
  const [state, action, pending] = useActionState(submit, { status: "idle", message: "" });
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state.field) return;
    const input = form.current?.elements.namedItem(state.field);
    if (input instanceof HTMLElement) input.focus();
  }, [state]);

  // React resets the form after each submit; the default values put back what was typed.
  const field = (name: DemoField) => ({
    id: name,
    name,
    maxLength: maxLengths[name],
    defaultValue: state.values?.[name] ?? "",
    "aria-invalid": state.field === name || undefined,
    "aria-describedby": state.field === name ? "demo-message" : undefined,
  });

  return (
    <form
      ref={form}
      className={styles.form}
      action={action}
      onSubmit={(event) => {
        if (pending) event.preventDefault();
      }}
      noValidate
    >
      <div className={styles.row}>
        <label htmlFor="name">
          Your name
          <input {...field("name")} autoComplete="name" required />
        </label>
        <label htmlFor="pharmacy">
          Pharmacy
          <input {...field("pharmacy")} autoComplete="organization" required />
        </label>
      </div>
      <div className={styles.row}>
        <label htmlFor="email">
          Email
          <input {...field("email")} type="email" autoComplete="email" required />
        </label>
        <label htmlFor="phone">
          Phone
          <input {...field("phone")} type="tel" autoComplete="tel" />
        </label>
      </div>
      <label htmlFor="size">
        How many tills and branches?
        <textarea {...field("size")} placeholder="e.g. 2 branches, 5 tills, one dispensary" />
      </label>
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor={trapField}>
          Leave this empty
          <input id={trapField} name={trapField} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {/* Not "disabled" while sending: that would drop keyboard focus. */}
      <button className={`btn ${styles.submit}`} type="submit" aria-disabled={pending}>
        Request a demo
      </button>
      <p id="demo-message" className={styles.message} role="status">
        {pending ? "Sending…" : state.message}
      </p>
    </form>
  );
}
