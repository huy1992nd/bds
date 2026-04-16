"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // Mô phỏng gửi form — có thể gắn API thật sau
    await new Promise((r) => setTimeout(r, 800));
    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Họ tên
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Nguyễn Văn A"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-900 dark:placeholder-slate-500"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="email@example.com"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-900 dark:placeholder-slate-500"
          />
        </div>
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Số điện thoại
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="090 123 4567"
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-900 dark:placeholder-slate-500"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
          Nội dung
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Viết tin nhắn hoặc góp ý của bạn..."
          className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-600 dark:bg-slate-900 dark:placeholder-slate-500"
        />
      </div>

      {status === "sent" && (
        <div className="rounded-xl bg-emerald-50 py-3 px-4 text-sm font-medium text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300">
          Đã gửi tin nhắn. Chúng tôi sẽ phản hồi sớm!
        </div>
      )}
      {status === "error" && (
        <div className="rounded-xl bg-red-50 py-3 px-4 text-sm font-medium text-red-800 dark:bg-red-900/30 dark:text-red-300">
          Có lỗi. Vui lòng thử lại.
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-xl bg-emerald-600 py-3.5 font-semibold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-70 dark:focus:ring-offset-slate-900"
      >
        {status === "sending" ? "Đang gửi..." : "Gửi tin nhắn"}
      </button>
    </form>
  );
}
