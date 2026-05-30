import { globalAxios } from "../../api/axios";
import { MdLogout } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { IoIosHelpCircle } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import { ButtonsList } from "../ButtonsList";
import { logoutUser, handleLogoutAll } from "../../api/authApi";
import { useNavigate } from "react-router";
import { MdAdminPanelSettings } from "react-icons/md";
import type { ButtonsListType } from "../ButtonsList";
import { isUserRoleAllowed } from "../../utils/authUtils";


export function SideBarFooterMenu({ userRole }: { userRole: string }) {

  const navigate = useNavigate();

  const buttons: ButtonsListType[] = [
    {
      icon: FaUser,
      label: "Profile",
      onClick: () => {
        console.log("Profile clicked");
      },
      allowed: false,
    },
    {
      icon: IoMdSettings,
      label: "Settings",
      onClick: () => {
        console.log("Settings clicked");
      },
      allowed: false,
    },
    {
      icon: IoIosHelpCircle,
      label: "Help",
      onClick: () => {
        console.log("Help clicked");
      },
      allowed: false,
    },
    {
      icon: MdLogout,
      label: "Logout",
      onClick: logoutUser,
      allowed: false,

    },
    {
      icon: MdLogout,
      label: "Logout All",
      onClick: handleLogoutAll,
      allowed: false,
    },
    {
      icon: MdAdminPanelSettings,
      label: "Admin Panel",
      onClick: () => {
        navigate("/admin");
      },
      allowed: !isUserRoleAllowed(userRole, "grp2")
    }
  ];

  console.log("user rle in footer menu", userRole)

  return (
    <div className="absolute w-55 bottom-full left-1 z-10 bg-tertiary border border-secondary rounded-xl">
      <ButtonsList dropdownButtons={buttons} />
    </div>
  );
}
