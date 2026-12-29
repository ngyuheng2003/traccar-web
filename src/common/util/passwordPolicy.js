// Mirrors org.traccar.helper.PasswordPolicy on the server, which is the final check.
export const passwordMinLength = 8;

export const isPasswordStrong = (password) =>
  password.length >= passwordMinLength && /\p{Nd}/u.test(password);

export const isPasswordWeak = (password) => Boolean(password) && !isPasswordStrong(password);
