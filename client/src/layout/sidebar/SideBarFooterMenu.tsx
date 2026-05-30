import { globalAxios } from "../../api/axios";
import { MdLogout } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { IoIosHelpCircle } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import { ButtonsList } from "../../components/ButtonsList";
import { logoutUser, handleLogoutAll } from "../../api/authApi";
import { useNavigate } from "react-router";
import { MdAdminPanelSettings } from "react-icons/md";



export function SideBarFooterMenu() {

  const navigate = useNavigate();

  const buttons = [
    {
      icon: FaUser,
      label: "Profile",
      onClick: () => {
        console.log("Profile clicked");
      },
    },
    {
      icon: IoMdSettings,
      label: "Settings",
      onClick: () => {
        console.log("Settings clicked");
      },
    },
    {
      icon: IoIosHelpCircle,
      label: "Help",
      onClick: () => {
        console.log("Help clicked");
      },
    },
    {
      icon: MdLogout,
      label: "Logout",
      onClick: logoutUser,
    },
    {
      icon: MdLogout,
      label: "Logout All",
      onClick: handleLogoutAll,
    },
    {
      icon: MdAdminPanelSettings,
      label: "Admin Panel",
      onClick: () => {
        navigate("/admin");
      },
      hidden: true,
    }
  ];

  return (
    <div className="absolute w-55 bottom-full left-1 z-10 bg-tertiary border border-secondary rounded-xl">
      <ButtonsList dropdownButtons={buttons} />
    </div>
  );
}
