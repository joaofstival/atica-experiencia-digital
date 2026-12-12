/**
 * /cardapio/[slug] — página própria do produto. Dono: S3.
 *
 * Next 16.5 (cacheComponents + Partial Prefetching): `params` é dado da URL e precisa ser
 * lido DENTRO de <Suspense>, num componente filho — nunca com await no topo da página.
 * Com cacheComponents, generateStaticParams precisa devolver ao menos um item.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductDetail } from "@/components/product/ProductDetail";
import { getProduct, products } from "@/content/menu";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cardapio/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product ? { title: product.name, description: product.tagline } : {};
}

export default function ProductPage({ params }: PageProps<"/cardapio/[slug]">) {
  return (
    <Suspense fallback={<div style={{ minHeight: "100svh" }} />}>
      <ProductBySlug params={params} />
    </Suspense>
  );
}

async function ProductBySlug({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
