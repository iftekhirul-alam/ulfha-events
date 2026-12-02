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
