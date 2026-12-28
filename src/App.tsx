import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { NewYearHero } from './components/NewYearHero';
import { OffersSection } from './components/OffersSection';
import { ReelsGallery } from './components/ReelsGallery';
import { TechnologySection } from './components/TechnologySection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { FEATURED_OFFERS } from './data/clinicData';

const DEFAULT_OFFER = `${FEATURED_OFFERS[0].title} (${FEATURED_OFFERS[0].price} ج)`;

export default function App() {
  const [selectedOffer, setSelectedOffer] = useState<string>(DEFAULT_OFFER);

  const scrollToBooking = (offerLabel?: string) => {
    if (offerLabel) {
      setSelectedOffer(offerLabel);
    }
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FDF6F4] text-[#340E1F]">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main className="w-full">
        <NewYearHero onSelectFeaturedOffer={() => scrollToBooking(DEFAULT_OFFER)} />
        <OffersSection onPickOffer={(label) => scrollToBooking(label)} />
        <ReelsGallery />
        <TechnologySection />
        <BookingSection
          selectedOffer={selectedOffer}
          onSelectOfferChange={setSelectedOffer}
        />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
