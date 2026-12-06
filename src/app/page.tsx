import {
  BeautyTipsSection,
  BrandsSection,
  CategoriesSection,
  CuratedCollectionsTabs,
  CustomerReviewsSection,
  FeaturedProductsSection,
  HeroSection,
  StoreContactSection,
} from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <BrandsSection />
      <FeaturedProductsSection />
      <CuratedCollectionsTabs />
      <BeautyTipsSection />
      <CustomerReviewsSection />
      <StoreContactSection />
    </>
  );
}
