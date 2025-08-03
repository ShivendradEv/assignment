"use client";

import React, { useEffect, useState } from "react";
import axiosInstance from "@/lib/axios";
import { useRouter } from "next/navigation";
import "./Product.css"

interface ProductMedia {
    url: string;
    alt: string;
}

interface ProductCategory {
    name: string;
}

interface Product {
    id: string;
    name: string;
    seoDescription: string;
    category: ProductCategory;
    media: ProductMedia[];
}

interface ProductEdge {
    node: Product;
}

export default function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axiosInstance.post("", {
                    query: `
                            {
                                products(first: 12, channel: "online-inr") {
                                    edges {
                                        node {
                                            id
                                            name
                                            seoDescription
                                            category {
                                                name
                                            }
                                            media {
                                                url
                                                alt
                                            }
                                        }
                                    }
                                }
                            }
                    `,
                });

                const productEdges: ProductEdge[] = res?.data?.data?.products?.edges;
                const productList: Product[] = productEdges?.map((edge) => edge.node);
                setProducts(productList);
            } catch (err) {
                setError("Failed to load products.");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const router = useRouter();

    const handleViewMore = (id: string) => {
        router.push(`/product-list/${id}`);
    };

    if (loading) return <p>Loading products...</p>;
    if (error) return <p>{error}</p>;

    return (
        <>
            <div className="product-list-head">
                <h1>All Products</h1>
                <h3>Everything you need, all in one spot</h3>
            </div>
            <div className="product-list">
                {products?.map((product) => (
                    <div key={product.id} className="product">
                        <img
                            src={product.media && product.media.length > 0 ? product.media[0].url : 'fallback.webp'}
                            alt={product.media && product.media.length > 0 ? product.media[0].alt : "Product image"}
                            className="thumbnail"
                            onError={(e) => {
                                e.currentTarget.src = 'fallback.webp';
                            }}
                        />
                        <div className="content">
                            {product.category?.name ? <p className="category">{product.category.name}</p> : <p className="empty-category"></p>}
                            <h2 className="title" title={product.name}>{product.name}</h2>
                            <p className="description">{product.seoDescription}</p>
                            <button onClick={() => handleViewMore(product.id)} className="btn">View more</button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
