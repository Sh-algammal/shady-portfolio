import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Send } from "lucide-react";
import { submitContact } from "@/lib/contact.functions";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const send = useServerFn(submitContact);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("sending");
    try {
      await send({
        data: {
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          message: String(fd.get("message") ?? ""),
          website: String(fd.get("website") ?? ""),
        },
      });
      form.reset();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full border border-hairline bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm";

  return (
    <form onSubmit={onSubmit} className="relative mt-8 grid gap-3 sm:grid-cols-2" autoComplete="on">
      <label className="sr-only" htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" required maxLength={100} placeholder="Your name" autoComplete="name" aria-label="Name" className={field} />
      <label className="sr-only" htmlFor="contact-email">Your email</label>
      <input id="contact-email" name="email" type="email" required maxLength={255} placeholder="Your email" autoComplete="email" aria-label="Email" className={field} />
      <label className="sr-only" htmlFor="contact-message">Your message</label>
      <textarea id="contact-message" name="message" required maxLength={2000} rows={5} placeholder="Your message" aria-label="Message" className={`${field} sm:col-span-2`} />
      <div className="absolute left-[-9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button
          type="submit"
          disabled={status === "sending"}
          className="h-auto border border-primary px-4 py-3 font-mono text-xs font-semibold hover:bg-primary/85"
        >
          <Send className="h-4 w-4" /> {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        {status === "done" && <p role="status" className="font-mono text-xs text-primary">Message saved. Thanks.</p>}
        {status === "error" && <p role="alert" className="font-mono text-xs text-destructive">Could not save your message. Please try again.</p>}
      </div>
    </form>
  );
}
