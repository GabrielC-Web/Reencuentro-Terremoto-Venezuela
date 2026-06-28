import TopBar from "@/components/layout/TopBar";
import HeroSection from "@/components/home/HeroSection";
import QuickStats from "@/components/home/QuickStats";
import RecentCases from "@/components/home/RecentCases";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <main className="flex flex-col gap-6 p-4">
        <HeroSection />
        <QuickStats />
        <RecentCases />
      </main>
    </>
  );
}
