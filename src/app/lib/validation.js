/**
 * Validates registration password rules:
 * - At least 6 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 */
export function validatePassword(password) {
  const value = password || "";
  const minLength = value.length >= 6;
  const hasUppercase = /[A-Z]/.test(value);
  const hasLowercase = /[a-z]/.test(value);

  const missing = [];
  if (!minLength) missing.push("at least 6 characters");
  if (!hasUppercase) missing.push("an uppercase letter");
  if (!hasLowercase) missing.push("a lowercase letter");

  return {
    valid: missing.length === 0,
    error:
      missing.length > 0
        ? `Password must include ${missing.join(", ")}.`
        : null,
    checks: {
      minLength,
      hasUppercase,
      hasLowercase,
    },
  };
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
}

export function isValidHttpUrl(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function getTomorrowInputDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
