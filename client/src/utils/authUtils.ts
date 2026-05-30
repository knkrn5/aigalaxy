export function isUserRoleAllowed(allowedRoles: string[], userRole: string): boolean {
  return allowedRoles.includes(userRole);
}
