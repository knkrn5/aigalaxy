import { MdLogout, MdAdminPanelSettings } from "react-icons/md";
import { IoLogOut } from "react-icons/io5";
import { FaUser, FaUserCircle } from "react-icons/fa";
import { IoIosHelpCircle, IoMdSettings } from "react-icons/io";
import { ButtonsList } from "../ButtonsList";
import { logoutUser, handleLogoutAll } from "../../api/authApi";
import { useNavigate } from "react-router";
import type { ButtonsListType } from "../ButtonsList";
import { isUserRoleAllowed } from "../../utils/authUtils";
import { usePopup } from "../../contexts/popupContext";


type SidebarFooterMenuProps = {
  userRole: string,
  setisSidebarFooterMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
}


export function SideBarFooterMenu({ userRole, setisSidebarFooterMenuOpen }: Readonly<SidebarFooterMenuProps>) {

  const navigate = useNavigate();
  const { showPopup } = usePopup();

  async function handleLogout() {
    const res = await logoutUser();
    if (res.success) {
      navigate("/login");
    } else {
      console.error("Logout failed:", res.message);
    }
  }

  const buttons: ButtonsListType[] = [
    {
      icon: FaUser,
      label: "Profile",
      onClick: () => {
        navigate("/profile");
        setisSidebarFooterMenuOpen(false);
      },
      allowed: false,
    },
    {
      icon: IoMdSettings,
      label: "Usage",
      onClick: () => {
        console.log("Usage");
        navigate("/usage");
        setisSidebarFooterMenuOpen(false);
      },
      allowed: false,
    },
    {
      icon: MdLogout,
      label: "Logout",
      onClick: () => {
        showPopup({
          // popupStyle: "",
          buttonsStyle: "flex-col mt-2",
          header: "Logout Confirmation",
          selfClose: true,
          popupMsg: "Are you sure you want to logout?",
          PopupIcon: { Icon: IoLogOut },
          onClose: () => console.log("popup closed"),
          button1: { label: "Logout From all Devices", action: handleLogoutAll, style: "w-full text-white bg-red-500 hover:bg-red-800 transition-all duration-200 ease-out" },
          button2: { label: "Logout", action: handleLogout, style: "w-full bg-secondary ring-0 transition-all duration-200 ease-out hover:ring-2 hover:ring-red-500 focus:ring-2 focus:ring-red-500" },
        });
        setisSidebarFooterMenuOpen(false);
      },
      allowed: false,

    },
    {
      icon: IoIosHelpCircle,
      label: "Upgrade",
      onClick: () => {
        navigate("/upgrade");
        setisSidebarFooterMenuOpen(false);
      },
      allowed: false,
    },
    {
      icon: MdAdminPanelSettings,
      label: "Admin Panel",
      onClick: () => {
        navigate("/admin");
        setisSidebarFooterMenuOpen(false);
      },
      allowed: !isUserRoleAllowed(userRole, "grp3")
    },
  ];


  return (
    <div className="absolute w-55 bottom-full left-1 z-10 bg-tertiary border border-secondary rounded-xl">
      <ButtonsList dropdownButtons={buttons} />
    </div>
  );
}
