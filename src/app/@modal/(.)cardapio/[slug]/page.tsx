/**
 * Detalhe do produto em painel, aberto por navegação suave (rota interceptada). Dono: S3.
 * Recarregar a URL abre a página /cardapio/[slug].
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductModal } from "@/components/product/ProductModal";
import { getProduct, products } from "@/content/menu";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product ? { title: product.name, description: product.tagline } : {};
}

export default function InterceptedProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={null}>
      <ModalBySlug params={params} />
    </Suspense>
  );
}

async function ModalBySlug({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductModal key={product.id} product={product} />;
}
