/* ==========================================================================
   Formatting & Safe Text Utilities
   ========================================================================== */

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const inrExactFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export function formatINR(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "₹0";
  return inrFormatter.format(Math.round(num));
}

export function formatINRExact(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "₹0.00";
  return inrExactFormatter.format(num);
}

export function formatNumberIN(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "0";
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(Math.round(num));
}

export function formatOrdinal(day) {
  const n = Number(day);
  if (n % 100 >= 11 && n % 100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

export function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function parseCurrencyInput(raw) {
  const cleaned = String(raw ?? "").replace(/[^0-9]/g, "");
  if (!cleaned) return NaN;
  return parseInt(cleaned, 10);
}

export function formatTimestampNow() {
  return new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
