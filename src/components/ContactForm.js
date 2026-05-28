"use client";

import { useState } from "react";
import Button from "./Button";

const initialState = {
  name: "",
  email: "",
  message: ""
};

export default function ContactForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate() {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = "Enter a valid email";
    if (values.message.trim().length < 10) nextErrors.message = "Message should be at least 10 characters";
    return nextErrors;
  }

  function submitForm(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      setSent(true);
      setValues(initialState);
    }, 700);
  }

  return (
    <form onSubmit={submitForm} className="rounded-lg bg-white p-6 shadow-soft">
      <div className="grid gap-4">
        <Field label="Name" name="name" value={values.name} error={errors.name} onChange={updateField} />
        <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={updateField} />
        <label className="grid gap-2 text-sm font-semibold">
          Message
          <textarea name="message" value={values.message} onChange={updateField} rows={5} className="rounded-md border border-black/10 px-3 py-3 font-normal outline-none transition focus:border-butter focus:ring-4 focus:ring-butter/20" />
          {errors.message ? <span className="text-xs text-red-600">{errors.message}</span> : null}
        </label>
      </div>
      <Button type="submit" className="mt-5 w-full" variant="dark">{isLoading ? "Sending..." : "Send Message"}</Button>
      {sent ? <p className="mt-3 text-sm font-semibold text-olive">Thanks, your message is ready for the sales team.</p> : null}
    </form>
  );
}

function Field({ label, error, ...inputProps }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input {...inputProps} className="h-11 rounded-md border border-black/10 px-3 font-normal outline-none transition focus:border-butter focus:ring-4 focus:ring-butter/20" />
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
