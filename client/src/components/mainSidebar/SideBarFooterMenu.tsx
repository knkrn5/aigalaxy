import { globalAxios } from "../../api/axios";
import { MdLogout } from "react-icons/md";
import { IoLogOut } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { IoIosHelpCircle } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import { ButtonsList } from "../ButtonsList";
import { logoutUser, handleLogoutAll } from "../../api/authApi";
import { useNavigate } from "react-router";
import { MdAdminPanelSettings } from "react-icons/md";
import type { ButtonsListType } from "../ButtonsList";
import { isUserRoleAllowed } from "../../utils/authUtils";
import { useAppDispatch } from "../../stores/storeHook";
import { usePopup } from "../../contexts/popupContext";
// import { setPopupMsg } from "../../stores/slices/popupSlice";

type SidebarFooterMenuProps = {
  userRole: string,
  setisSidebarFooterMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
}




export function SideBarFooterMenu({ userRole, setisSidebarFooterMenuOpen }: SidebarFooterMenuProps) {

  const navigate = useNavigate();
  const { showPopup } = usePopup();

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
      onClick: () => {
        showPopup({
          // popupStyle: "",
          buttonsStyle: "flex-col mt-2",
          header: "Logout Confirmation",
          selfClose: true,
          popupMsg: "Are you sure you want to logout?",
          PopupIcon: IoLogOut,
          onClose: () => console.log("popup closed"),
          button1: { label: "Logout From all Devices", action: handleLogoutAll, style: "w-full text-white bg-red-500 hover:bg-red-800 " },
          button2: { label: "Logout", action: logoutUser, style: "w-full bg-secondary ring-0 hover:ring-2 hover:ring-red-500 focus:ring-2 focus:ring-red-500" },
        });
        setisSidebarFooterMenuOpen(false);
      },
      allowed: false,

    },
    // {
    //   icon: MdLogout,
    //   label: "Logout All",
    //   onClick: handleLogoutAll,
    //   allowed: false,
    // },
    {
      icon: MdAdminPanelSettings,
      label: "Admin Panel",
      onClick: () => {
        navigate("/admin");
      },
      allowed: !isUserRoleAllowed(userRole, "grp3")
    }
  ];


  return (
    <div className="absolute w-55 bottom-full left-1 z-10 bg-tertiary border border-secondary rounded-xl">
      <ButtonsList dropdownButtons={buttons} />
    </div>
  );
}
