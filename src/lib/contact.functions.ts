import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(1).max(2000),
  website: z.string().max(100).optional().default(""),
});

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => schema.parse(input))
  .handler(async ({ data }) => {
    if (data.website.trim().length > 0) return { ok: true };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { name, email, message } = data;
    const { error } = await supabaseAdmin.from("contact_submissions").insert({ name, email, message });
    if (error) throw new Error("Could not save message");
    return { ok: true };
  });
