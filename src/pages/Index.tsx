import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { FAQ } from "@/components/FAQ";
import { ChatBot } from "@/components/ChatBot";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Benefits />
      <FAQ />
      <ChatBot />
    </div>
  );
};

export default Index;
