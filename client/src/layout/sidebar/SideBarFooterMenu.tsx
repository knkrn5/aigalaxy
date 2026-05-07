import { globalAxios } from "../../api/axios";
import { MdLogout } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { IoIosHelpCircle } from "react-icons/io";
import { IoMdSettings } from "react-icons/io";
import { DropdownButtons } from "../../components/DropdownButtons";
import { handleLogout, handleLogoutAll } from "../../api/authApi";


export function SideBarFooterMenu() {
  // async function handleLogout() {
  //   try {
  //     const res = await globalAxios.get("/auth/logout");

  //     console.log(res.data);
  //   } catch (err) {
  //     console.error("Logout failed", err);
  //   }
  // }

  const buttons = [
    {
      icon: <FaUser size={20} />,
      label: "Profile",
      onClick: () => {
        console.log("Profile clicked");
      },
    },
    {
      icon: <IoMdSettings size={20} />,
      label: "Settings",
      onClick: () => {
        console.log("Settings clicked");
      },
    },
    {
      icon: <IoIosHelpCircle size={20} />,
      label: "Help",
      onClick: () => {
        console.log("Help clicked");
      },
    },
    {
      icon: <MdLogout size={20} />,
      label: "Logout",
      onClick: handleLogout,
    },
    {
      icon: <MdLogout size={20} />,
      label: "Logout All",
      onClick: handleLogoutAll,
    },
  ];

  return (
    <div className="absolute w-55 bottom-full left-1 z-10 bg-tertiary rounded-2xl">
      {/* <button className="init-button" onClick={handleLogout}>
        Logout
      </button> */}
      {/* {buttons.map((button, index) => (
        <button
          key={index}
          className="init-button w-full flex items-center p-2 gap-2 rounded-xl hover-bg-secondary transition-colors"
          onClick={button.onClick}
        >
          {button.icon}
          {button.label}
        </button>
      ))} */}

      <DropdownButtons dropdownButtons={buttons} />
    </div>
  );
}
