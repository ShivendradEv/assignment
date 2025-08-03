"use client";

import { useEffect, useState } from "react";
import axiosInterface from "@/lib/axios";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from 'react-responsive-carousel';
import './ProductDetails.css';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  productType: {
    id: string;
    name: string;
  };
  media: {
    id: string;
    url: string;
    alt: string;
    type: string;
  }[];
  variants: {
    id: string;
    name: string;
    sku: string;
    pricing: {
      price: {
        gross: {
          amount: number;
          currency: string;
        };
      };
    };
    attributes: {
      attribute: {
        id: string;
        name: string;
      };
      values: {
        id: string;
        name: string;
      }[];
    }[];
  }[];
  defaultVariant: {
    id: string;
    name: string;
    sku: string;
    pricing: {
      priceUndiscounted: {
        gross: {
          amount: number;
          currency: string;
        };
      };
      price: {
        gross: {
          amount: number;
          currency: string;
        };
      };
    };
  } | null;
  isAvailableForPurchase: boolean;
  availableForPurchase: string | null;
}

interface ProductListProps {
  productId: string;
}

function ProductDetails({ productId }: ProductListProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axiosInterface.post("", {
          query: `
            query GetProduct($id: ID, $slug: String, $channel: String) {
              product(id: $id, slug: $slug, channel: $channel) {
                id
                name
                slug
                description
                seoTitle
                seoDescription
                category {
                  id
                  name
                  slug
                }
                productType {
                  id
                  name
                }
                media {
                  id
                  url
                  alt
                  type
                }
                defaultVariant {
                  id
                  name
                  sku
                  pricing {
                    priceUndiscounted {
                      gross {
                        amount
                        currency
                      }
                    }
                    price {
                      gross {
                        amount
                        currency
                      }
                    }
                  }
                }
                variants {
                  id
                  name
                  sku
                  pricing {
                    price {
                      gross {
                        amount
                        currency
                      }
                    }
                  }
                  attributes {
                    attribute {
                      id
                      name
                    }
                    values {
                      id
                      name
                    }
                  }
                }
                attributes {
                  attribute {
                    id
                    name
                  }
                  values {
                    id
                    name
                  }
                }
                isAvailableForPurchase
                availableForPurchase
              }
            }
          `,
          variables: {
            id: decodeURIComponent(productId),
            channel: "online-inr",
          },
        });

        const productData: Product = res.data.data.product;
        setProduct(productData);
      } catch (err) {
        console.error(err);
        setError("Failed to load product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>No product found.</p>;

  return (
    <div className="product-details">
      <div className="image">
        {product.media && product.media.length > 0 && (
          <Carousel
            showThumbs={false}
            showStatus={false}
            infiniteLoop
            autoPlay
            interval={3000}
            className="max-w-md mx-auto"
          >
            {product.media.map((m) => (
              <div key={m.id}>
                <img
                  src={m.url || '/fallback.jpg'}
                  alt={m.alt || 'Product image'}
                  onError={(e) => (e.currentTarget.src = '/fallback.jpg')}
                  className="rounded"
                />
              </div>
            ))}
          </Carousel>
        )}
      </div>
      <div className="content">
        <p className="category">{product.category.name}</p>
        <h1 className="title">{product.name}</h1>

        <div className="description" dangerouslySetInnerHTML={{ __html: product.seoDescription }} />
        <div className="availability">
          <strong>Available: </strong>
          {product.isAvailableForPurchase ? `Yes` : "No"}
        </div>
        <div className="variants">
          <strong>Variants:</strong>
          <ul>
            {product.variants && product.variants.map((variant) => (
              <li key={variant.id}>
                {variant?.name} - {variant?.pricing?.price?.gross?.currency} {variant?.pricing?.price?.gross?.amount}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
