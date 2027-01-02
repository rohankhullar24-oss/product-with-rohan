// The optional "support this app" payment. Safe to import from client and server.

export const SUPPORT_RECEIPT_PREFIX = "sup_";

/** Rupee amounts a visitor can pick from. The order route refuses anything else. */
export const SUPPORT_AMOUNTS_INR: readonly number[] = [49, 99, 199];

export function isSupportAmount(inr: unknown): inr is number {
  return typeof inr === "number" && SUPPORT_AMOUNTS_INR.includes(inr);
}
