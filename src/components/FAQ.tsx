import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is n8n and how does it work?",
    answer: "n8n is an open-source workflow automation platform that allows you to connect different apps and services without programming. You create visual workflows that automatically trigger actions based on various events.",
  },
  {
    question: "How long does automation implementation take?",
    answer: "It depends on the complexity of your processes. Simple automations can be ready within a week, while more complex projects take 2-4 weeks. We always start with a consultation where we determine the scope and timeline together.",
  },
  {
    question: "Which apps can you connect?",
    answer: "n8n supports hundreds of integrations - from popular tools like Google Workspace, Slack, Notion, to CRM systems (HubSpot, Salesforce), email platforms, and custom APIs. If an app has an API, we can connect it.",
  },
  {
    question: "Do I need technical knowledge to run the automations?",
    answer: "No, we take care of everything. Automations run independently 24/7 and we continuously monitor them. If needed, we can train you on how to modify or trigger workflows manually.",
  },
  {
    question: "What if something goes wrong?",
    answer: "We design robust solutions with error handling logic and notifications. Every workflow includes error handling and logging. If a problem occurs, we immediately notify you and ensure a fix.",
  },
  {
    question: "How is pricing calculated?",
    answer: "Pricing depends on the complexity and number of workflows. We offer a free consultation where we review your needs and prepare a price quote. Most projects range from a few thousand to tens of thousands of dollars.",
  },
  {
    question: "Can you help with n8n hosting?",
    answer: "Yes, we provide complete solutions including n8n instance setup, security, backups, and maintenance. We can host on our servers or help set it up on yours.",
  },
  {
    question: "Do you offer training?",
    answer: "Yes, we offer both individual training for your team and ongoing support. After implementation, we teach you the basics of working with n8n so you can make minor adjustments yourself.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about automation with n8n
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
