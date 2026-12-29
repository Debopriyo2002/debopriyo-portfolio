export type FieldKey = "name" | "email" | "phone" | "message";

const longest: Record<FieldKey, number> = { name: 100, email: 200, phone: 30, message: 5000 };

/** Checks one answer. Returns what to fix, or null. The form and the server both use it. */
export function checkField(key: FieldKey, value: string): string | null {
  if (value.length > longest[key]) return `Keep this under ${longest[key]} characters.`;
  if (key === "name" && !value) return "Type your name to go on.";
  if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))
    return "That needs to look like name@example.com.";
  if (key === "phone" && value) {
    const digits = value.replace(/\D/g, "").length;
    if (/[^0-9+()\-\s]/.test(value) || digits < 7 || digits > 15)
      return "Use 7 to 15 digits, or leave it empty to skip.";
  }
  if (key === "message" && !value) return "Type a message to go on.";
  return null;
}
