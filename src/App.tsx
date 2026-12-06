import { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import type { EditorTab } from './components/ConfigEditorModal';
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
  type LocationInfo,
  type ServiceItem,
} from './data/siteConfig';

const ConfigEditorModal = lazy(() =>
  import('./components/ConfigEditorModal').then((module) => ({
    default: module.ConfigEditorModal,
  })),
);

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
  const [services, setServices] = useState<ServiceItem[]>(() =>
    loadStoredJson<ServiceItem[]>(STORAGE_KEYS.services, INITIAL_SERVICES),
  );
  const [gallery, setGallery] = useState<GalleryItem[]>(loadGalleryItems);
  const [location, setLocation] = useState<LocationInfo>(() =>
    loadStoredJson<LocationInfo>(STORAGE_KEYS.location, INITIAL_LOCATION),
  );

  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('services');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.services, JSON.stringify(services));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [services]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.gallery, JSON.stringify(gallery));
    } catch {
      // Ignore storage quota errors cleanly for large images
    }
  }, [gallery]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.location, JSON.stringify(location));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [location]);

  const openEditor = (tab: EditorTab) => {
    setEditorTab(tab);
    setEditorOpen(true);
  };

  const handleAddPhotos = (newItems: GalleryItem[]) => {
    setGallery((prev) => [...prev, ...newItems]);
  };

  const handleResetAll = () => {
    setServices(INITIAL_SERVICES);
    setLocation(INITIAL_LOCATION);
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.removeItem(STORAGE_KEYS.services);
      window.localStorage.removeItem(STORAGE_KEYS.location);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-white">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <GallerySection
            items={gallery}
            onAddPhotos={handleAddPhotos}
          />
          <ServicesSection
            services={services}
            onOpenEditor={() => openEditor('services')}
          />
          <LocationSection
            location={location}
            onOpenLocationEditor={() => openEditor('location')}
          />
          <BookingSection />
          <SocialSection />
        </main>
        <Footer onOpenEditor={() => openEditor('services')} />

        {editorOpen && (
          <Suspense fallback={null}>
            <ConfigEditorModal
              isOpen={editorOpen}
              initialTab={editorTab}
              services={services}
              location={location}
              onSaveServices={setServices}
              onSaveLocation={setLocation}
              onResetAll={handleResetAll}
              onClose={() => setEditorOpen(false)}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}
