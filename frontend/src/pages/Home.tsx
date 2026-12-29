import React from 'react';
import { Hero } from '../components/home/Hero';
import { CategoryExplorer } from '../components/home/CategoryExplorer';
import { TrendingProducts } from '../components/home/TrendingProducts';
import { Collections } from '../components/home/Collections';
import { DealsSection } from '../components/home/DealsSection';
import { NewArrivalsCarousel } from '../components/home/NewArrivalsCarousel';
import { SmartDiscovery } from '../components/home/SmartDiscovery';
import { PromoBanner } from '../components/home/PromoBanner';
import { Newsletter } from '../components/home/Newsletter';

export const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <CategoryExplorer />
      <TrendingProducts />
      <Collections />
      <DealsSection />
      <NewArrivalsCarousel />
      <SmartDiscovery />
      <PromoBanner />
      <Newsletter />
    </div>
  );
};
