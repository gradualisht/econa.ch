"use client";

import { motion } from "framer-motion";
import { Copy, Search, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Copy,
    title: "Link kopieren",
    description: "Kopiere die URL deines gewünschten Produkts von einem beliebigen Shop",
    color: "text-brand-blue",
    bgColor: "bg-blue-50",
  },
  {
    icon: Search,
    title: "Bei econa einfügen", 
    description: "Füge den Link in unser Suchfeld ein und starte den Vergleich",
    color: "text-brand-green",
    bgColor: "bg-green-50",
  },
  {
    icon: TrendingUp,
    title: "Preise vergleichen",
    description: "Erhalte sofort eine Übersicht aller verfügbaren Angebote und spare Geld",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
];

export function Steps() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            So einfach geht's
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            In nur drei Schritten zum besten Preis – schnell, transparent und kostenlos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              {/* Step Number */}
              <div className="relative mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${step.bgColor} group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon className={`w-8 h-8 ${step.color}`} />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gray-900 text-white text-sm font-bold rounded-full flex items-center justify-center">
                  {index + 1}
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connection Line (nicht bei letztem Element) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 -z-10 transform translate-x-8">
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-brand-light rounded-full text-sm text-gray-700">
            <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse"></div>
            <span>Bereit in weniger als 10 Sekunden</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}