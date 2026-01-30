import { HeroSection } from "@/components/home/hero-section";
import { Categories } from "@/components/home/categories";
import { Trending } from "@/components/home/trending";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <HeroSection />
      <Categories />
      <Trending />
    </div>
  );
}
