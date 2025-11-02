"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ALLOWED_DOMAINS } from "@/lib/validators";

const faqs = [
  {
    id: "shops",
    question: "Welche Online-Shops werden unterstützt?",
    answer: `Aktuell unterstützen wir die grössten Schweizer Online-Shops: ${ALLOWED_DOMAINS.join(", ")}. Wir erweitern unser Netzwerk kontinuierlich um weitere vertrauensvolle Händler.`,
  },
  {
    id: "cost",
    question: "Kostet die Nutzung von econa.ch etwas?",
    answer: "Nein, econa.ch ist komplett kostenlos. Wir finanzieren uns nicht über Affiliate-Links oder Werbung, sondern möchten Schweizer Konsument:innen einen neutralen und transparenten Preisvergleich bieten.",
  },
  {
    id: "privacy", 
    question: "Wie werden meine Daten geschützt?",
    answer: "Wir halten uns strikt an das Schweizer Datenschutzgesetz (revDSG). Wir speichern keine persönlichen Daten, setzen keine Tracking-Cookies ein und geben keine Informationen an Dritte weiter. Ihre Suchanfragen werden anonymisiert verarbeitet.",
  },
  {
    id: "accuracy",
    question: "Wie aktuell sind die Preisangaben?",
    answer: "Wir aktualisieren die Preise mehrmals täglich. Beim Aufruf einer Produktseite werden die Preise in Echtzeit abgerufen. Dennoch können sich Preise zwischen unserem Check und Ihrem Kauf ändern - wir empfehlen daher, den finalen Preis im jeweiligen Shop zu prüfen.",
  },
];

export function FAQ() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Häufig gestellte Fragen
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Alles was Sie über econa.ch wissen müssen.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="bg-white rounded-lg border border-gray-200 px-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-4">
            Haben Sie weitere Fragen?
          </p>
          <a
            href="mailto:info@econa.ch"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-blue/80 font-semibold transition-colors"
          >
            Kontaktieren Sie uns
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}