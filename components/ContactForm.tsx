"use client";
import { useState } from "react";
import { services, site } from "@/lib/site";
import { WhatsApp } from "./Icon";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      "New enquiry from website",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `Service: ${f.get("service")}`,
      `Location: ${f.get("location") || "-"}`,
      `Details: ${f.get("message") || "-"}`,
    ].join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true);
  }

  const field = "mt-2 w-full rounded-md border border-line bg-paper px-4 py-3 text-base text-ink outline-none transition focus:border-navy-700 focus:bg-white focus:ring-2 focus:ring-navy-100";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="block text-sm font-semibold text-navy-900">Your name *
        <input name="name" required autoComplete="name" className={field} placeholder="e.g. Rahul Sharma" />
      </label>
      <label className="block text-sm font-semibold text-navy-900">Phone number *
        <input name="phone" required type="tel" inputMode="tel" pattern="[0-9+ ]{10,14}" autoComplete="tel" className={field} placeholder="10-digit mobile" />
      </label>
      <label className="block text-sm font-semibold text-navy-900">Service needed
        <select name="service" className={field} defaultValue={services[1].title}>
          {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>Other</option>
        </select>
      </label>
      <label className="block text-sm font-semibold text-navy-900">Site location
        <input name="location" className={field} placeholder="e.g. Sector 50, Noida" />
      </label>
      <label className="block text-sm font-semibold text-navy-900 sm:col-span-2">Tell us about the work
        <textarea name="message" rows={5} className={field} placeholder="Plot size, number of floors, timeline, or the problem you're facing…" />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">Your enquiry opens in WhatsApp so it reaches us instantly.</p>
        <button type="submit" className="btn btn-primary"><WhatsApp /> Send enquiry</button>
      </div>
      {sent && <p role="status" className="rounded-md bg-green-50 p-4 text-sm font-medium text-green-800 sm:col-span-2">Thanks! WhatsApp should have opened with your message. If not, call us on +91 {site.contacts[0].phone}.</p>}
    </form>
  );
}
