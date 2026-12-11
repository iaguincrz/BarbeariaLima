import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AmbientBackground } from './components/AmbientBackground';
import { BookingSection } from './components/BookingSection';
import { CinematicIntro } from './components/CinematicIntro';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SocialSection } from './components/SocialSection';
import {
  INITIAL_GALLERY,
  INITIAL_LOCATION,
  INITIAL_SERVICES,
  STORAGE_KEYS,
  type GalleryItem,
} from './data/siteConfig';

function loadStoredJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') {
    return fallback;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadGalleryItems(): GalleryItem[] {
  const stored = loadStoredJson<GalleryItem[]>(STORAGE_KEYS.gallery, []);
  const officialIds = new Set(INITIAL_GALLERY.map((item) => item.id));
  const customExtras = stored.filter((item) => !officialIds.has(item.id));
  return [...INITIAL_GALLERY, ...customExtras];
}

export default function App() {
  const [gallery, setGallery] = useState<GalleryItem[]>(loadGalleryItems);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.gallery, JSON.stringify(gallery));
    } catch {
      // Ignore storage quota errors cleanly for large images
    }
  }, [gallery]);

  const handleAddPhotos = (newItems: GalleryItem[]) => {
    setGallery((prev) => [...prev, ...newItems]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <CinematicIntro />
      <AmbientBackground />
      <div className="relative z-10 min-h-screen text-white">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <GallerySection
            items={gallery}
            onAddPhotos={handleAddPhotos}
          />
          <ServicesSection services={INITIAL_SERVICES} />
          <LocationSection location={INITIAL_LOCATION} />
          <BookingSection />
          <SocialSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
