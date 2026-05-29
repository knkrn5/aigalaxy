import { useEffect, useRef, useState } from 'react';
import { RiMenuUnfold3Fill } from 'react-icons/ri';
import { Outlet, useNavigate } from 'react-router';
import AdminHeader from '../components/header/AdminHeader';
import { useAppSelector } from "../stores/storeHook";
import { selectIsUserAuthenticated } from '../stores/slices/userSlice';
import AdminSidebarNavigation from '../components/adminSidebar/AdminSidebarNav';
import { MdAdminPanelSettings } from "react-icons/md";


export default function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);

    const sidebarRef = useRef<HTMLDivElement>(null);
    const menuBarButtonRef = useRef<HTMLButtonElement>(null);

    const isUserAuthenticated = useAppSelector(selectIsUserAuthenticated);

    const navigate = useNavigate();


    useEffect(() => {
        function handleResize() {
            setIsSmallScreen(window.innerWidth < 768);
        }

        function handleClickOutside(event: MouseEvent | TouchEvent) {
            if (
                isSidebarOpen &&
                !sidebarRef.current?.contains(event.target as Node) &&
                !menuBarButtonRef.current?.contains(event.target as Node)
            ) {
                setIsSidebarOpen(false);
            }
        }

        window.addEventListener('resize', handleResize);
        document.addEventListener('pointerup', handleClickOutside);
        return () => {
            window.removeEventListener('resize', handleResize);
            document.removeEventListener('pointerup', handleClickOutside);
        };
    }, [isSidebarOpen, isSmallScreen]);

    return (
        <div className={` md:grid md:grid-cols-[250px_1fr] gap-2 bg-primary text-primary`}>
            {/* Sidebar */}
            <div
                ref={sidebarRef}
                className={`h-full z-50 bg-primary border-r border-primary transition-transform  ${isSmallScreen &&
                    ` absolute max-md:w-[280px] transition-transform duration-500 ease-in-out  ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
                    }`
                    }`}
            >
                {/* menu bar button */}
                {isSmallScreen && (
                    <button
                        type="button"
                        title={isSidebarOpen ? 'Close menu' : 'Open menu'}
                        aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
                        ref={menuBarButtonRef}
                        className="init-button absolute w-fit top-10 -right-13 m-1 p-2 rounded-r-lg bg-tertiary"
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    >
                        <RiMenuUnfold3Fill
                            size={32}
                            className={`${isSidebarOpen && 'scale-x-[-1] duration-300 transition-transform'} `}
                        />
                    </button>
                )}
                <div className="px-2">
                    <div className="flex items-center space-x-1"
                    >
                        <MdAdminPanelSettings size={32}
                            className="hover:scale-110 transition-transform ease-in-out cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate("/admin");
                            }}
                        />
                        <h3 className="font-Archivo-Black font-extrabold text-2xl py-2 ">Admin</h3>
                    </div>


                    <aside className=" w-full overflow-y-auto h-full">
                        <AdminSidebarNavigation />
                    </aside>
                </div>
            </div>

            {/* Main Content  */}
            <div className=" transition-transform h-screen overflow-y-auto">
                <AdminHeader isUserAuthenticated={isUserAuthenticated} />
                <Outlet />
            </div>
        </div>
    );
}
