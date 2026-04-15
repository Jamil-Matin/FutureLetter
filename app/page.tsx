"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Clock3,
  Send,
  CalendarDays,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

type FormState = {
  message: string;
  deliveryDate: string;
  deliveryTime: string;
  primaryEmail: string;
  secondaryEmail: string;
};

type ErrorState = Partial<Record<keyof FormState, string>>;

export default function Page() {
  const [form, setForm] = useState<FormState>({
    message: "",
    deliveryDate: "",
    deliveryTime: "",
    primaryEmail: "",
    secondaryEmail: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<ErrorState>({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const combinedDateTime = useMemo(() => {
    if (!form.deliveryDate || !form.deliveryTime) return "";
    return `${form.deliveryDate}T${form.deliveryTime}`;
  }, [form.deliveryDate, form.deliveryTime]);

  const humanDateTime = useMemo(() => {
    if (!combinedDateTime) return "";
    const parsed = new Date(combinedDateTime);
    if (Number.isNaN(parsed.getTime())) return "";
    return parsed.toLocaleString();
  }, [combinedDateTime]);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function validate() {
    const nextErrors: ErrorState = {};

    if (!form.message.trim()) nextErrors.message = "Please write your letter.";
    if (!form.deliveryDate) nextErrors.deliveryDate = "Choose a delivery date.";
    if (!form.deliveryTime) nextErrors.deliveryTime = "Choose a delivery time.";

    if (!form.primaryEmail.trim()) {
      nextErrors.primaryEmail = "Primary email is required.";
    } else if (!emailRegex.test(form.primaryEmail)) {
      nextErrors.primaryEmail = "Enter a valid email address.";
    }

    if (form.secondaryEmail && !emailRegex.test(form.secondaryEmail)) {
      nextErrors.secondaryEmail = "Enter a valid second email address.";
    }

    if (combinedDateTime) {
      const delivery = new Date(combinedDateTime);
      const now = new Date();
      if (delivery <= now) {
        nextErrors.deliveryDate = "Delivery must be set in the future.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  }

  function resetForm() {
    setSubmitted(false);
    setForm({
      message: "",
      deliveryDate: "",
      deliveryTime: "",
      primaryEmail: "",
      secondaryEmail: "",
    });
    setErrors({});
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              No signup. Just write it and schedule it.
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Send a letter to your future self
            </h1>

            <p className="max-w-2xl text-base text-slate-800 md:text-lg">
              Write a message, choose when it should arrive, and send it to one
              required email plus an optional second email.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-slate-900">
                Schedule your letter
              </h2>
              <p className="text-sm text-slate-700">
                Simple, private, and built for one thing only.
              </p>
            </div>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Your letter
                  </label>
                  <textarea
                    id="message"
                    value={form.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="Write something your future self should read..."
                    className="min-h-[220px] w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                  />
                  {errors.message && (
                    <p className="text-sm font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="deliveryDate"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Delivery date
                    </label>
                    <input
                      id="deliveryDate"
                      type="date"
                      value={form.deliveryDate}
                      onChange={(e) => updateField("deliveryDate", e.target.value)}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                    />
                    {errors.deliveryDate && (
                      <p className="text-sm font-medium text-red-600">
                        {errors.deliveryDate}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="deliveryTime"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Delivery time
                    </label>
                    <input
                      id="deliveryTime"
                      type="time"
                      value={form.deliveryTime}
                      onChange={(e) => updateField("deliveryTime", e.target.value)}
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                    />
                    {errors.deliveryTime && (
                      <p className="text-sm font-medium text-red-600">
                        {errors.deliveryTime}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="primaryEmail"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Required email
                    </label>
                    <input
                      id="primaryEmail"
                      type="email"
                      value={form.primaryEmail}
                      onChange={(e) => updateField("primaryEmail", e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                    />
                    {errors.primaryEmail && (
                      <p className="text-sm font-medium text-red-600">
                        {errors.primaryEmail}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="secondaryEmail"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Optional second email
                    </label>
                    <input
                      id="secondaryEmail"
                      type="email"
                      value={form.secondaryEmail}
                      onChange={(e) => updateField("secondaryEmail", e.target.value)}
                      placeholder="optional@example.com"
                      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
                    />
                    {errors.secondaryEmail && (
                      <p className="text-sm font-medium text-red-600">
                        {errors.secondaryEmail}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-4 font-medium text-white transition hover:bg-slate-800"
                >
                  <Send className="h-4 w-4" />
                  Schedule letter
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-white p-2 shadow">
                    <ShieldCheck className="h-5 w-5 text-slate-900" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">
                      Your letter is scheduled
                    </h2>
                    <p className="text-sm text-slate-700">
                      This demo shows the finished user flow.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3 text-sm md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="font-semibold text-slate-900">Delivery</p>
                    <p className="mt-1 text-slate-800">
                      {humanDateTime || "Not set"}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <p className="font-semibold text-slate-900">Recipients</p>
                    <p className="mt-1 break-all text-slate-800">
                      {form.primaryEmail}
                      {form.secondaryEmail ? `, ${form.secondaryEmail}` : ""}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <p className="font-semibold text-slate-900">Letter preview</p>
                  <p className="mt-2 whitespace-pre-wrap text-slate-800">
                    {form.message}
                  </p>
                </div>

                <button
                  onClick={resetForm}
                  className="rounded-2xl border border-slate-300 bg-white px-4 py-3 font-medium text-slate-900 transition hover:bg-slate-100"
                >
                  Schedule another
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.4 }}
          className="space-y-6"
        >
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-xl font-semibold text-slate-900">
              How this would work for real
            </h3>
            <p className="mb-4 text-sm text-slate-700">
              Minimal setup, no accounts required.
            </p>

            <div className="space-y-4 text-sm text-slate-800">
              <div className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-900" />
                <div>
                  <p className="font-semibold text-slate-900">Frontend form</p>
                  <p className="text-slate-800">
                    The page collects the message, delivery date/time, one required
                    email, and one optional backup email.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-slate-900" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Backend stores the letter
                  </p>
                  <p className="text-slate-800">
                    When the form is submitted, a backend API saves the data in a
                    database with a scheduled delivery timestamp.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-slate-900" />
                <div>
                  <p className="font-semibold text-slate-900">
                    Scheduled email job
                  </p>
                  <p className="text-slate-800">
                    A cron job or serverless scheduler checks for letters due for
                    delivery and sends them automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-xl font-semibold text-slate-900">
              Suggested stack
            </h3>
            <p className="mb-4 text-sm text-slate-700">
              Simple and cheap for an MVP.
            </p>

            <div className="grid gap-3 text-sm">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="font-semibold text-slate-900">Frontend</p>
                <p className="text-slate-800">Next.js + Tailwind</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="font-semibold text-slate-900">Database</p>
                <p className="text-slate-800">Supabase Postgres</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="font-semibold text-slate-900">Email sending</p>
                <p className="text-slate-800">Resend</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="font-semibold text-slate-900">Scheduling</p>
                <p className="text-slate-800">Vercel Cron</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}