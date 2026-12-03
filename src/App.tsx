/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { InquiryMode, ReservationSection } from './components/ReservationSection';
import { ServicesSection } from './components/ServicesSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
import { MenuCategoryId } from './data/restaurantData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [selectedDishes, setSelectedDishes] = useState<Record<string, number>>({});
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('table');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSpecialtyCategory = (category: MenuCategoryId) => {
    setActiveCategory(category);
    scrollToSection('menu');
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setSelectedDishes((prev) => {
      const nextQty = (prev[itemId] || 0) + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[itemId];
        return rest;
      }
      return { ...prev, [itemId]: nextQty };
    });
  };

  const handleOrderDish = (itemId: string) => {
    setSelectedDishes((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));
    setInquiryMode('delivery');
    scrollToSection('reserve');
  };

  const handleClearSelection = () => {
    setSelectedDishes({});
  };

  const handleProceedToOrder = () => {
    setInquiryMode('delivery');
    scrollToSection('reserve');
  };

  const handleReserveClick = () => {
    setInquiryMode('table');
    scrollToSection('reserve');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F6] text-[#141A16]">
      <Navbar onReserveClick={handleReserveClick} />
      <main className="flex-1">
        <HeroSection
          onExploreMenu={() => scrollToSection('menu')}
          onReserveClick={handleReserveClick}
        />
        <SpecialtiesSection onSelectCategory={handleSelectSpecialtyCategory} />
        <MenuSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          selectedDishes={selectedDishes}
          onUpdateQuantity={handleUpdateQuantity}
          onOrderDish={handleOrderDish}
          onClearSelection={handleClearSelection}
          onProceedToOrder={handleProceedToOrder}
        />
        <ServicesSection />
        <ReservationSection
          mode={inquiryMode}
          onModeChange={setInquiryMode}
          selectedDishes={selectedDishes}
          onClearSelection={handleClearSelection}
        />
      </main>
      <Footer />
    </div>
  );
}
