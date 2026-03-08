import HeroSection from "@/components/landing/Hero";

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-white dark:bg-black/5">
      <div className="min-h-screen px-4 sm:px-6 lg:px-8">
        <HeroSection />
      </div>
    </main>
  );
}
