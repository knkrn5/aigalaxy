import ThemeToggle from "../themeToogle";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
import { LuGhost } from "react-icons/lu";
import { FaGhost } from "react-icons/fa6";
import { useState } from "react";
import { Link } from "react-router";

export default function AdminHeader() {

    return (
        <header className="relative bg-primary backdrop-blur-xl border-b-2 border-primary">
            <div className="px-2 py-1">
                <div className="flex items-center justify-between">


                    {/* Header actions */}
                    {/* <div className="flex items-center gap-4"> */}
                    <ThemeToggle />
                    <Link
                        to="/register"
                        type="button"
                        className="px-4 py-1 font-Oswald rounded-xl bg-tertiary border-b border-secondary text-primary hover-bg-secondary hover:scale-105 shadow-md shadow-black transition-transform cursor-pointer"
                        title="Login to your account"
                    >
                        Sign Up
                    </Link>
                    {/* </div> */}
                </div>
            </div>
        </header>
    );
}
