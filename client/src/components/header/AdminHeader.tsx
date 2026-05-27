import ThemeToggle from "../themeToogle";
import { Link } from "react-router";
import ProfileIconComp from "../userProfileComponents/ProfileIconComp";
import { useAppSelector } from "../../stores/storeHook";

export default function AdminHeader({ isUserAuthenticated }: Readonly<{
    isUserAuthenticated: boolean | null;
}>) {

    const user = useAppSelector((state) => state.user);

    return (
        <header className="relative bg-primary backdrop-blur-xl border-b-2 border-primary">
            <div className="px-2 py-1">
                <div className="flex items-center justify-between">


                    {/* Header actions */}
                    <ThemeToggle />
                    {!isUserAuthenticated ? (
                        <Link
                            to="/register"
                            type="button"
                            className="px-4 py-1 font-Oswald rounded-xl bg-tertiary border-b border-secondary text-primary hover-bg-secondary hover:scale-105 shadow-md shadow-black transition-transform cursor-pointer"
                            title="Login to your account"
                        >
                            Sign Up
                        </Link>) :
                        <ProfileIconComp text={user.firstName} UserIconStyle="size-8" textIconStyle="size-9 p-2" />
                    }
                </div>
            </div>
        </header>
    );
}
