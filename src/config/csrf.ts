import { csrfSync } from "csrf-sync";

const { csrfSynchronisedProtection, generateToken, invalidCsrfTokenError } =
  csrfSync();

export { csrfSynchronisedProtection, generateToken, invalidCsrfTokenError };
