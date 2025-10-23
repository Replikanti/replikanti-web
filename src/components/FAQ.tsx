import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Co je n8n a jak funguje?",
    answer: "n8n je open-source platforma pro automatizaci workflow, která umožňuje propojit různé aplikace a služby bez nutnosti programování. Vytváříte vizuální workflow, které automaticky spouští akce na základě různých spouštěčů.",
  },
  {
    question: "Jak dlouho trvá implementace automatizace?",
    answer: "Záleží na složitosti vašich procesů. Jednoduché automatizace můžeme mít hotové během týdne, komplexnější projekty zabírají 2-4 týdny. Vždy začínáme konzultací, kde společně určíme rozsah a časový plán.",
  },
  {
    question: "Jaké aplikace můžete propojit?",
    answer: "n8n podporuje stovky integrací - od populárních nástrojů jako Google Workspace, Slack, Notion, přes CRM systémy (HubSpot, Salesforce), e-mailové platformy až po vlastní API. Pokud má aplikace API, můžeme ji propojit.",
  },
  {
    question: "Potřebuji technické znalosti pro provoz automatizací?",
    answer: "Ne, o všechno se postaráme my. Automatizace běží samostatně 24/7 a my je průběžně monitorujeme. V případě potřeby vás proškolíme, jak workflow upravit nebo spustit manuálně.",
  },
  {
    question: "Co když se něco pokazí?",
    answer: "Navrhujeme robustní řešení s chybovou logikou a upozorněními. Každé workflow obsahuje error handling a logování. Pokud nastane problém, okamžitě vás upozorníme a zajistíme opravu.",
  },
  {
    question: "Jak se počítá cena?",
    answer: "Cena se odvíjí od složitosti a počtu workflow. Nabízíme konzultaci zdarma, kde společně projdeme vaše potřeby a připravíme cenovou nabídku. Většina projektů se pohybuje v řádech desítek tisíc Kč.",
  },
  {
    question: "Můžete mi pomoci i s hostingem n8n?",
    answer: "Ano, zajistíme komplexní řešení včetně nastavení n8n instance, zabezpečení, zálohování a údržby. Můžeme hostovat na našich serverech nebo pomoci s nastavením na vašich.",
  },
  {
    question: "Nabízíte také školení?",
    answer: "Ano, nabízíme jak individuální školení pro váš tým, tak průběžnou podporu. Po implementaci vás naučíme základy práce s n8n, abyste mohli dělat drobné úpravy sami.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Často kladené otázky
          </h2>
          <p className="text-xl text-muted-foreground">
            Vše, co potřebujete vědět o automatizaci s n8n
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card border border-border rounded-lg px-6 shadow-soft hover:shadow-glow transition-all"
            >
              <AccordionTrigger className="text-left hover:no-underline py-6">
                <span className="font-semibold text-lg">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
