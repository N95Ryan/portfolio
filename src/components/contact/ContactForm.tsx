import { useEffect, useState } from "react";
import type { Language } from "@types/index";
import { FIELD_LIMITS } from "@utils/contactSpam";

interface ContactFormProps {
  lang: Language;
  translations: {
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      send: string;
    };
    messages: {
      success: string;
      error_email_send: string;
    };
  };
}

const labelClassName =
  "font-mono uppercase tracking-widest text-xs text-gray-500 mb-2";

const fieldClassName =
  "w-full p-3 bg-[#121212] text-white border border-white/10 focus:outline-none focus:border-[#a855f7] disabled:opacity-50";

export default function ContactForm({
  lang,
  translations,
}: ContactFormProps) {
  const t = translations.form;
  const tMessages = translations.messages;
  const [formLoadedAt, setFormLoadedAt] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [response, setResponse] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setFormLoadedAt(Date.now());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResponse("");
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          lang,
          company,
          formLoadedAt,
        }),
      });

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        setError(tMessages.error_email_send);
        return;
      }

      let data;
      try {
        const text = await res.text();
        data = JSON.parse(text);
      } catch {
        setError(tMessages.error_email_send);
        return;
      }

      if (res.ok) {
        setResponse(tMessages.success);
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setCompany("");
        setFormLoadedAt(Date.now());
      } else {
        const errorMsg = data?.message || tMessages.error_email_send;
        setError(errorMsg);
      }
    } catch {
      setError(tMessages.error_email_send);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full p-6 md:p-8 bg-[#121212] border border-white/10">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div
          className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="name" className={labelClassName}>
            {t.name}
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClassName}
            required
            minLength={2}
            maxLength={FIELD_LIMITS.name}
            disabled={isSubmitting}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="email" className={labelClassName}>
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClassName}
            required
            maxLength={FIELD_LIMITS.email}
            disabled={isSubmitting}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="subject" className={labelClassName}>
            {t.subject}
          </label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className={fieldClassName}
            required
            minLength={3}
            maxLength={FIELD_LIMITS.subject}
            disabled={isSubmitting}
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="message" className={labelClassName}>
            {t.message}
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={fieldClassName}
            rows={5}
            required
            minLength={10}
            maxLength={FIELD_LIMITS.message}
            disabled={isSubmitting}
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full px-6 py-3 bg-[#a855f7] text-[#121212] font-mono uppercase tracking-widest text-sm hover:bg-[#c084fc] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a855f7]"
        >
          {isSubmitting ? "..." : t.send}
        </button>
      </form>
      {response && (
        <p
          role="status"
          className="mt-6 text-left font-mono text-sm text-green-400"
        >
          {response}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-6 text-left font-mono text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}