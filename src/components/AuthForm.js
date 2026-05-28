"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "./Button";

export default function AuthForm({ mode = "login" }) {
  const isRegister = mode === "register";
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
    setErrors((current) => ({ ...current, [event.target.name]: "" }));
  }

  function validate() {
    const nextErrors = {};
    if (isRegister && values.name.trim().length < 2) nextErrors.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(values.email)) nextErrors.email = "Enter a valid email";
    if (values.password.length < 6) nextErrors.password = "Password must be 6+ characters";
    return nextErrors;
  }

  function submitForm(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 700);
  }

  return (
    <form onSubmit={submitForm} className="w-full max-w-md rounded-lg bg-white p-7 shadow-soft">
      <p className="text-sm font-bold text-olive">{isRegister ? "Create account" : "Welcome back"}</p>
      <h1 className="mt-2 text-3xl font-bold">{isRegister ? "Start customizing today" : "Login to dashboard"}</h1>
      <div className="mt-6 grid gap-4">
        {isRegister ? <Field label="Full name" name="name" value={values.name} error={errors.name} onChange={updateField} /> : null}
        <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={updateField} />
        <Field label="Password" name="password" type="password" value={values.password} error={errors.password} onChange={updateField} />
      </div>
      <Button type="submit" className="mt-6 w-full">{isLoading ? "Please wait..." : isRegister ? "Create Account" : "Login"}</Button>
      <p className="mt-5 text-center text-sm text-muted">
        {isRegister ? "Already have an account?" : "New to KR Customizer?"}{" "}
        <Link href={isRegister ? "/login" : "/register"} className="font-bold text-ink underline">
          {isRegister ? "Login" : "Register"}
        </Link>
      </p>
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
