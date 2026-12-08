import { HomePageClient } from "@/components/HomePageClient";
import { HeroSection } from "@/components/sections/HeroSection";

// The studio and project selection are build-time HTML. Only availability,
// contact requests and newsletter submissions need the live API.
export const dynamic = "force-static";

export default function HomePage() {
  return <HomePageClient><HeroSection/></HomePageClient>;
}
