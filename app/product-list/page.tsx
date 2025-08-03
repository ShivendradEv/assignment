"use client";

import { useAppSelector } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ProductList from "@/components/ProductList/ProductList";

export default function Dashboard() {
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
        }
    }, [isAuthenticated, router]);

    return (
        <div className="container">
            <ProductList />
        </div>
    );
}
