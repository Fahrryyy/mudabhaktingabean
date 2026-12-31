import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AgendaSection, CTASection, GallerySection, HeroSection, NewsSection, ProfileSection, ProgramsSection, VideoSection, VisionMissionSection } from "@/components/sections/HomeSections";

export default function Home() { return <><a className="skip-link" href="#konten">Lewati ke konten utama</a><Navbar /><main id="konten"><HeroSection /><ProfileSection /><VisionMissionSection /><ProgramsSection /><AgendaSection /><NewsSection /><VideoSection /><GallerySection /><CTASection /></main><Footer /></>; }
