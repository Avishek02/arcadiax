export const validatePassword = p => p.length >= 6 && /[A-Z]/.test(p) && /[a-z]/.test(p);
