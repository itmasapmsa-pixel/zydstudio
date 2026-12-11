/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import type {
  RealReviewItem,
  StudioWorkItem,
  WorkKind,
} from './data/studioData';
import {
  deleteStudioWork,
  fetchReviews,
  fetchWorks,
  submitReview,
} from './lib/api';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VideoEditingSection } from './components/VideoEditingSection';
import { PosterDesigningSection } from './components/PosterDesigningSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MediaLightbox } from './components/MediaLightbox';
import { StudioUploadModal } from './components/StudioUploadModal';

export default function App() {
  const [, setIntroDone] = useState(false);
  const [works, setWorks] = useState<StudioWorkItem[]>([]);
  const [reviews, setReviews] = useState<RealReviewItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<StudioWorkItem | null>(null);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined
  );
  const [uploadModalKind, setUploadModalKind] = useState<WorkKind | null>(null);

  const loadStudioData = useCallback(async () => {
    try {
      const [loadedWorks, loadedReviews] = await Promise.all([
        fetchWorks(),
        fetchReviews(),
      ]);
      setWorks(loadedWorks);
      setReviews(loadedReviews);
    } catch (err) {
      console.error('Failed to load studio data:', err);
    }
  }, []);

  useEffect(() => {
    void loadStudioData();
  }, [loadStudioData]);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleWorkUploaded = useCallback((work: StudioWorkItem) => {
    setWorks((prev) => [work, ...prev]);
  }, []);

  const handleDeleteWork = useCallback(
    async (workId: string, studioUsername: string) => {
      await deleteStudioWork(workId, studioUsername);
      setWorks((prev) => prev.filter((item) => item.id !== workId));
    },
    []
  );

  const handleSubmitReview = useCallback(
    async (payload: {
      authorName: string;
      service: string;
      roleOrProject: string;
      rating: number;
      quote: string;
    }) => {
      const created = await submitReview(payload);
      setReviews((prev) => [created, ...prev]);
    },
    []
  );

  const handleSelectServiceForContact = useCallback((serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const videos = works.filter((w) => w.kind === 'video');
  const posters = works.filter((w) => w.kind === 'poster');

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100">
      <IntroLoader onComplete={handleIntroComplete} />

      <Navbar />

      <main>
        <HeroSection
          latestVideo={videos[0]}
          videoCount={videos.length}
          posterCount={posters.length}
          onOpenLatestVideo={setSelectedItem}
        />

        <VideoEditingSection
          videos={videos}
          onSelectWork={setSelectedItem}
          onOpenUpload={() => setUploadModalKind('video')}
          onSelectServiceForContact={handleSelectServiceForContact}
        />

        <PosterDesigningSection
          posters={posters}
          onSelectWork={setSelectedItem}
          onOpenUpload={() => setUploadModalKind('poster')}
          onSelectServiceForContact={handleSelectServiceForContact}
        />

        <PortfolioSection
          works={works}
          onSelectItem={setSelectedItem}
          onOpenUpload={(kind) => setUploadModalKind(kind)}
        />

        <TestimonialsSection
          reviews={reviews}
          onSubmitReview={handleSubmitReview}
        />

        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer />

      <FloatingWhatsApp />

      <MediaLightbox
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onDelete={handleDeleteWork}
      />

      <StudioUploadModal
        open={uploadModalKind !== null}
        defaultKind={uploadModalKind ?? 'video'}
        onClose={() => setUploadModalKind(null)}
        onUploaded={handleWorkUploaded}
      />
    </div>
  );
}
