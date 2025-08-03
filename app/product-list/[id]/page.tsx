"use client";

import { useParams, useRouter } from "next/navigation";
import { useAppSelector } from "@/hooks/useAuth";
import { useEffect } from "react";
import ProductDetails from "@/components/ProductDetails/ProductDetails";

export default function Dashboard() {
    const { id } = useParams();
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push("/login");
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) return null;

    return <div className="container"><ProductDetails productId={id as string} /></div>;
}
