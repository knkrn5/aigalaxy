export function isUserRoleAllowed(userRole: string, allowedRoles: string[] = ["admin"]): boolean {
  return allowedRoles.includes(userRole);
}
