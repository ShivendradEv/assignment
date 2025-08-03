"use client";

import { useEffect } from "react";
import Login from "@/components/Login/Login";
import { useAppSelector } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function LoginPage() {

    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const router = useRouter();

    useEffect(() => {
        if (isAuthenticated) {
            router.push("/");
        }
    }, [isAuthenticated, router]);

    return (
        <>
            <Login />
        </>
    );
}
