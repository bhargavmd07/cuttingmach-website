import { useState, useEffect } from "react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { HomePage } from "@/pages/HomePage";
import { MachinesPage } from "@/pages/MachinesPage";
import { GuidePage } from "@/pages/GuidePage";
import { EnquiryPage } from "@/pages/EnquiryPage";

export default function App() {
  const getInitialTab = (): string => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#/", "").replace("#", "");
      if (["overview", "machines", "guide", "enquiry"].includes(hash)) {
        return hash;
      }
      const pathname = window.location.pathname.replace(/^\/+/, "");
      if (pathname.includes("machines")) return "machines";
      if (pathname.includes("guide")) return "guide";
      if (pathname.includes("enquiry")) return "enquiry";
    }
    return "overview";
  };

  const [activeTab, setActiveTab] = useState<string>(getInitialTab);
  const [selectedMachineCategory, setSelectedMachineCategory] = useState<string>("All");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#/", "").replace("#", "");
      if (["overview", "machines", "guide", "enquiry"].includes(hash)) {
        setActiveTab(hash);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (tab: string) => {
    setActiveTab(tab);
    window.location.hash = `#/${tab}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary selection:text-white">
      <SiteHeader activeTab={activeTab} onNavigate={navigateTo} />
      
      <main className="flex-1">
        {activeTab === "overview" && (
          <HomePage
            onNavigate={navigateTo}
            onSelectMachineCategory={(cat) => setSelectedMachineCategory(cat)}
          />
        )}
        {activeTab === "machines" && (
          <MachinesPage
            initialCategory={selectedMachineCategory}
            onNavigate={navigateTo}
          />
        )}
        {activeTab === "guide" && <GuidePage onNavigate={navigateTo} />}
        {activeTab === "enquiry" && (
          <EnquiryPage
            onNavigate={navigateTo}
            onSelectMachineCategory={(cat) => setSelectedMachineCategory(cat)}
          />
        )}
      </main>

      <SiteFooter onNavigate={navigateTo} />
    </div>
  );
}
