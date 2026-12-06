/** Small, dependency-free validators shared by the contact and booking forms. */

export const validators = {
  name: (v: string) => {
    if (!v.trim()) return "Please tell us your name.";
    if (v.trim().length < 2) return "Your name looks a little short.";
    return "";
  },
  /** Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6–9. */
  phone: (v: string) => {
    if (!v.trim()) return "Please add a phone number so we can reach you.";
    const digits = v.replace(/[\s-]/g, "").replace(/^(\+91|91|0)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) return "Enter a 10-digit mobile number, e.g. 98664 42727.";
    return "";
  },
  email: (v: string, required = false) => {
    if (!v.trim()) return required ? "Please add your email for the confirmation." : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())) return "That email doesn't look right. Check for typos.";
    return "";
  },
  message: (v: string, max = 1500) => {
    if (!v.trim()) return "Please write a short message.";
    if (v.trim().length < 10) return "A few more words will help us reply properly.";
    if (v.length > max) return `Please keep it under ${max.toLocaleString("en-IN")} characters.`;
    return "";
  },
};

export const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export const addDaysISO = (iso: string, n: number) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

export const nightsBetween = (a: string, b: string) =>
  Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
