"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import "./Header.css";
import { useAppSelector } from "@/hooks/useAuth";

const Header = () => {
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const router = useRouter();
    const pathname = usePathname();
    const dispatch = useDispatch();

    const handleNavigation = (path: string) => {
        router.push(path);
    };

    const handleLogout = () => {
        dispatch(logout());
        router.push("/login");
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-brand">
                    <button
                        type="button"
                        onClick={() => handleNavigation("/")}
                        className={pathname === "/" ? "active" : ""}
                    >
                        <img src="/logo.webp" alt="logo" />
                    </button>
                </div>
                <ul>
                    <li>
                        <button
                            type="button"
                            onClick={() => handleNavigation("/")}
                            className={pathname === "/" ? "active" : ""}
                        >
                            Home
                        </button>
                    </li>
                    <li>
                        <button
                            type="button"
                            onClick={() => handleNavigation("/product-list")}
                            className={pathname === "/product-list" ? "active" : ""}
                        >
                            Product list
                        </button>
                    </li>
                    <li>
                        {isAuthenticated &&
                            <button
                                type="button"
                                onClick={handleLogout}
                                className={pathname === "/logout" ? "active" : ""}
                            >
                                Logout
                            </button>
                        }
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Header;
