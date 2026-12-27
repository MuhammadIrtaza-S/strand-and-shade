import ShopBrowser from "@/components/ShopBrowser";

export default async function ShopPage({ searchParams }) {
  const { category = "" } = await searchParams;
  return <ShopBrowser key={category} initialCategory={category} />;
}
