"use server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";

const contact = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  subject: z.enum([
    "General inquiry",
    "Orders and delivery",
    "Returns and refunds",
    "Product question",
  ]),
  message: z.string().trim().min(10).max(3000),
});
const newsletter = z.object({ email: z.email().max(254) });
async function save(kind: string, value: object) {
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(
    path.join(dir, kind + ".ndjson"),
    JSON.stringify({ ...value, createdAt: new Date().toISOString() }) + "\n",
    "utf8",
  );
}
export async function sendContact(input: unknown) {
  const result = contact.safeParse(input);
  if (!result.success) return { ok: false };
  try {
    await save("contact", result.data);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
export async function subscribe(input: unknown) {
  const result = newsletter.safeParse(input);
  if (!result.success) return { ok: false };
  try {
    await save("newsletter", result.data);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
