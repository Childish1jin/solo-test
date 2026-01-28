import Hero from "@/components/Hero";
import InterestCard from "@/components/InterestCard";
import Footer from "@/components/Footer";

const interests = [
  {
    title: "Travel Adventures",
    description: "Exploring new cultures, capturing moments, and collecting memories from around the world.",
    imageUrl: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=travel%20adventures%20exploring%20new%20cultures%20map%20camera%20aesthetic%20warm%20tones&image_size=landscape_4_3"
  },
  {
    title: "Handicrafts & Scrapbooking",
    description: "Creating beautiful memories through paper crafts, scrapbooks, and handmade treasures.",
    imageUrl: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=handicrafts%20scrapbooking%20paper%20crafts%20handmade%20treasures%20cozy%20artistic%20warm%20lighting&image_size=landscape_4_3"
  },
  {
    title: "Visual Storytelling",
    description: "Documenting life's beautiful moments through photography and creative layouts.",
    imageUrl: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=visual%20storytelling%20photography%20creative%20layouts%20photo%20album%20memories%20elegant&image_size=landscape_4_3"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-secondary/30 flex flex-col">
      <Hero />
      
      <div className="py-24 px-6 md:px-12 max-w-7xl mx-auto space-y-24 w-full">
        {interests.map((interest, index) => (
          <InterestCard
            key={index}
            index={index}
            title={interest.title}
            description={interest.description}
            imageUrl={interest.imageUrl}
          />
        ))}
      </div>

      <Footer />
    </main>
  );
}
