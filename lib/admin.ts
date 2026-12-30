export function adminEmail() {
  return (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
}
export function isAdminEmail(email: string) {
  const admin = adminEmail();
  return Boolean(admin) && email.trim().toLowerCase() === admin;
}
export function canSetupFirstAdmin(users: { role: string }[]) {
  return !adminEmail() && !users.some((u) => u.role === "admin");
}
