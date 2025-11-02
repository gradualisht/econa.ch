import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Impressum - econa.ch",
  description: "Rechtliche Informationen und Kontaktdaten von econa.ch",
};

export default function ImpressumPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Impressum
          </h1>
          <p className="text-lg text-gray-600">
            Rechtliche Informationen gemäss Schweizer Recht
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 space-y-8">
          
          {/* Betreiber */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Betreiber der Website
            </h2>
            <div className="text-gray-600 space-y-2">
              <p><strong>Projekt:</strong> econa.ch</p>
              <p><strong>Status:</strong> Entwicklungsprojekt</p>
              <p><strong>E-Mail:</strong> info@econa.ch</p>
              <p><strong>Website:</strong> https://econa.ch</p>
            </div>
          </section>

          {/* Verantwortlichkeit */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Verantwortlich für den Inhalt
            </h2>
            <p className="text-gray-600">
              Die Verantwortung für alle Inhalte dieser Website liegt beim Betreiber.
              Bei Fragen oder Anregungen können Sie uns über die angegebenen Kontaktdaten erreichen.
            </p>
          </section>

          {/* Haftungsausschluss */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Haftungsausschluss
            </h2>
            <div className="text-gray-600 space-y-3">
              <p>
                <strong>Keine Gewähr:</strong> Alle Angaben auf dieser Website erfolgen ohne Gewähr. 
                Preise und Verfügbarkeiten können sich jederzeit ändern.
              </p>
              <p>
                <strong>Vollständigkeit:</strong> Wir erheben keinen Anspruch auf Vollständigkeit 
                der dargestellten Informationen.
              </p>
              <p>
                <strong>Externe Links:</strong> Für Inhalte verlinkter Seiten sind ausschließlich 
                deren Betreiber verantwortlich.
              </p>
            </div>
          </section>

          {/* Urheberrecht */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Urheberrecht
            </h2>
            <div className="text-gray-600 space-y-3">
              <p>
                Die Inhalte und Werke auf dieser Website unterliegen dem Schweizer Urheberrecht.
                Vervielfältigung, Bearbeitung und jede Art der Verwertung außerhalb der Grenzen 
                des Urheberrechts bedürfen der schriftlichen Zustimmung des Betreibers.
              </p>
              <p>
                Die private Nutzung ist gestattet. Kommerzielle Nutzung nur mit ausdrücklicher Genehmigung.
              </p>
            </div>
          </section>

          {/* Datenschutz */}
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Datenschutz
            </h2>
            <p className="text-gray-600">
              Informationen zur Erhebung und Verarbeitung Ihrer Daten finden Sie in unserer{" "}
              <Link href="/privacy" className="text-brand-blue hover:underline font-medium">
                Datenschutzerklärung
              </Link>.
            </p>
          </section>

        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Button variant="outline" asChild>
            <Link href="/">Zur Startseite</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/privacy">Datenschutz</Link>
          </Button>
        </div>

        {/* Last Updated */}
        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Letzte Aktualisierung: September 2025
          </p>
        </div>
      </div>
    </div>
  );
}
