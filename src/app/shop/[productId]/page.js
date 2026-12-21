import { notFound } from 'next/navigation';
import ProductDetail from '../../components/Shop/ProductDetail/ProductDetail';
import { PRODUCTS, getProductById, getProductDescription } from '../../data/products';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ productId: product.id }));
}

export async function generateMetadata({ params }) {
  const { productId } = await params;
  const product = getProductById(productId);

  if (!product) {
    return { title: 'Product Not Found | Mallinas Chocolates' };
  }

  return {
    title: `${product.name} | Mallinas Chocolates`,
    description: getProductDescription(product),
  };
}

export default async function ProductPage({ params }) {
  const { productId } = await params;
  const product = getProductById(productId);

  if (!product) notFound();

  const relatedProducts = PRODUCTS.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <ProductDetail
      key={product.id}
      product={product}
      description={getProductDescription(product)}
      relatedProducts={relatedProducts}
    />
  );
}
