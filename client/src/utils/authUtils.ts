const roleGroups = {
  grp1: ["admin"],
  grp2: ["admin", "manager"],
  grp3: ["admin", "manager", "user"],
};

export function isUserRoleAllowed(userRole: string, roleGroup: keyof typeof roleGroups = "grp1"): boolean {
  const allowedRoles = roleGroups[roleGroup];
  return allowedRoles.includes(userRole);
}
