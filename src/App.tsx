import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { AppProvider, useApp } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ItemModal } from "./components/ItemModal";
import { CartDrawer } from "./components/CartDrawer";
import {
  FloatingActions,
  OfflineIndicator,
  ScrollProgressBar,
  SearchModal,
  ToastStack,
} from "./components/Overlays";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { SignaturePicks } from "./sections/SignaturePicks";
import { MoodSection } from "./sections/MoodSection";
import { MenuSection } from "./sections/MenuSection";
import { QuizSection } from "./sections/QuizSection";
import { ReservationSection } from "./sections/ReservationSection";
import { OffersSection } from "./sections/OffersSection";
import { EventsSection } from "./sections/EventsSection";
import { GalleryAmbience } from "./sections/GalleryAmbience";
import { ReviewsSection } from "./sections/ReviewsSection";
import { BillSplitter } from "./sections/BillSplitter";
import { JournalSection } from "./sections/JournalSection";
import { FaqSection } from "./sections/FaqSection";
import { ContactSection } from "./sections/ContactSection";
import { JournalDetailPage } from "./pages/JournalDetailPage";
import { LegalPage } from "./pages/LegalPages";
import { AdminPage } from "./pages/AdminPage";
import { MobilePreviewShell } from "./components/MobilePreviewShell";

function MainShell() {
  const { setMenuFilterOverride } = useApp();
  const [route, setRoute] = useState<string>(() => window.location.pathname || "/");

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname || "/");
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const navigate = useCallback((path: string, hash?: string) => {
    if (window.location.pathname !== path) {
      const search = window.location.search || "";
      window.history.pushState({}, "", `${path}${search}`);
      setRoute(path);
    }
    if (hash === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleSelectMood = (categories: string[]) => {
    setMenuFilterOverride({ categories });
    navigate("/menu");
  };

  const renderContent = () => {
    if (route === "/menu") {
      return <MenuSection onBack={() => navigate("/", "top")} />;
    }
    if (route === "/admin") {
      return <AdminPage onHome={() => navigate("/", "top")} />;
    }
    if (route === "/privacy") {
      return <LegalPage type="privacy" onHome={() => navigate("/", "top")} />;
    }
    if (route === "/terms") {
      return <LegalPage type="terms" onHome={() => navigate("/", "top")} />;
    }
    if (route === "/refund") {
      return <LegalPage type="refund" onHome={() => navigate("/", "top")} />;
    }
    if (route.startsWith("/journal/")) {
      const slug = route.replace("/journal/", "");
      return (
        <JournalDetailPage
          slug={slug}
          onBack={() => navigate("/", "journal")}
          onNavigate={navigate}
        />
      );
    }
    if (route !== "/" && route !== "") {
      return <LegalPage type="404" onHome={() => navigate("/", "top")} />;
    }

    return (
      <>
        <HeroSection onNavigate={navigate} />
        <AboutSection />
        <SignaturePicks />
        <MoodSection
          onSelectMood={handleSelectMood}
          onOpenFullMenu={() => {
            setMenuFilterOverride(null);
            navigate("/menu");
          }}
        />
        <QuizSection />
        <ReservationSection />
        <OffersSection />
        <EventsSection />
        <GalleryAmbience />
        <ReviewsSection />
        <BillSplitter />
        <JournalSection onOpenArticle={(slug) => navigate(`/journal/${slug}`)} />
        <FaqSection />
        <ContactSection />
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6EFE6] pb-14 text-[#1F1612] transition-colors md:pb-0 dark:bg-[#1E120E] dark:text-[#F6EFE6]">
      <ScrollProgressBar />
      <Navbar onNavigate={navigate} />
      <main>{renderContent()}</main>
      <Footer onNavigate={navigate} />

      <ItemModal />
      <CartDrawer onNavigate={navigate} />
      <SearchModal />
      <ToastStack />
      <FloatingActions onNavigate={navigate} />
      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <MobilePreviewShell>
      <MotionConfig reducedMotion="user">
        <AppProvider>
          <MainShell />
        </AppProvider>
      </MotionConfig>
    </MobilePreviewShell>
  );
}
