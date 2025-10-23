import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { FAQ } from "@/components/FAQ";
import { ChatBot } from "@/components/ChatBot";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Benefits />
      <FAQ />
      <ChatBot />
      <Footer />
    </div>
  );
};

export default Index;
