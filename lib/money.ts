export const PLATFORM_FEE_PERCENT = 5;
export const MIN_PAYOUT_BDT = 500;
export const HOLD_HOURS = 72;
export function splitPayment(amount: number, gatewayCost: number) {
  const gross = Math.round(amount);
  const gateway = Math.min(Math.max(0, Math.round(gatewayCost)), Math.max(0, gross - Math.round((gross * PLATFORM_FEE_PERCENT) / 100)));
  const platformFee = Math.round((gross * PLATFORM_FEE_PERCENT) / 100);
  const creatorNet = gross - gateway - platformFee;
  return { gross, gatewayCost: gateway, platformFee, creatorNet };
}
export function estimateGatewayCost(amount: number, percent: number) {
  return Math.round((amount * percent) / 100);
}
export function availableAt(approvedAt: Date) {
  return new Date(approvedAt.getTime() + HOLD_HOURS * 3600 * 1000);
}
export function isAvailable(approvedAtIso: string | null, now = new Date()) {
  if (!approvedAtIso) return false;
  return availableAt(new Date(approvedAtIso)).getTime() <= now.getTime();
}
export function canRequestPayout(availableBalance: number) {
  return availableBalance >= MIN_PAYOUT_BDT;
}
export function formatBDT(n: number) {
  return "৳" + Math.round(n).toLocaleString("en-IN");
}
