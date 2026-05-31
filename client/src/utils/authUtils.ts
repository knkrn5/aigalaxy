const roleGroups = {
  grp1: ["owner"],
  grp2: ["owner", "admin"],
  grp3: ["owner", "admin", "manager"],
  grp4: ["owner", "admin", "manager", "user"],
};

export function isUserRoleAllowed(userRole: string, roleGroup: keyof typeof roleGroups = "grp1"): boolean {
  const allowedRoles = roleGroups[roleGroup];
  return allowedRoles.includes(userRole);
}
