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
      hidden: false,
    },
    {
      icon: IoMdSettings,
      label: "Settings",
      onClick: () => {
        console.log("Settings clicked");
      },
      hidden: false,
    },
    {
      icon: IoIosHelpCircle,
      label: "Help",
      onClick: () => {
        console.log("Help clicked");
      },
      hidden: false,
    },
    {
      icon: MdLogout,
      label: "Logout",
      onClick: logoutUser,
      hidden: false,

    },
    {
      icon: MdLogout,
      label: "Logout All",
      onClick: handleLogoutAll,
      hidden: false,
    },
    {
      icon: MdAdminPanelSettings,
      label: "Admin Panel",
      onClick: () => {
        navigate("/admin");
      },
      hidden: !isUserRoleAllowed(userRole, ["admin",  "manager"]),
    }
  ];

  console.log("user rle in footer menu", userRole)

  return (
    <div className="absolute w-55 bottom-full left-1 z-10 bg-tertiary border border-secondary rounded-xl">
      <ButtonsList dropdownButtons={buttons} />
    </div>
  );
}
