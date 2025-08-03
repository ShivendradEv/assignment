'use client'
import React, { useEffect } from 'react'
import { useAppSelector } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import Header from '@/components/Header/Header';
import Jumbotron from '@/components/Jumbotron/Jumbotron';
import ProductList from '@/components/ProductList/ProductList';

export default function Home() {

  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  return (
    <>
      <Jumbotron />
      <div className='container'>
        <ProductList />
      </div>
    </>
  );
}
