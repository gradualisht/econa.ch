import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Server, Eye, Clock, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Datenschutz - econa.ch",
  description: "Datenschutzerklärung gemäss revDSG und DSGVO für econa.ch",
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Datenschutzerklärung
          </h1>
          <p className="text-lg text-gray-600">
            Informationen zum Schutz Ihrer Daten gemäss revDSG und DSGVO
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          
          {/* Verantwortlicher */}
          <section className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-brand-blue" />
              <h2 className="text-xl font-semibold text-gray-900">
                Verantwortlicher
              </h2>
            </div>
            <div className="text-gray-600 space-y-2">
              <p><strong>econa.ch</strong> (Entwicklungsprojekt)</p>
              <p>E-Mail: info@econa.ch</p>
              <p>Bei Fragen zum Datenschutz können Sie uns jederzeit kontaktieren.</p>
            </div>
          </section>

          {/* Erhobene Daten */}
          <section className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Eye className="w-6 h-6 text-brand-blue" />
              <h2 className="text-xl font-semibold text-gray-900">
                Welche Daten erheben wir?
              </h2>
            </div>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Minimaler Ansatz</h3>
                <p className="text-gray-600">
                  Wir sammeln nur die absolut notwendigen Daten für den Preisvergleich. 
                  Keine Accounts, keine optionalen Cookies, kein Marketing-Tracking.
                </p>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-brand-green rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Eingaben:</strong> Produkt-URLs, die Sie zum Vergleich eingeben</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-brand-green rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Technische Logs:</strong> Request-ID, Domain, Statuscode, Latenzen (anonymisiert)</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-brand-green rounded-full mt-2 flex-shrink-0"></div>
                  <span><strong>Shop-Metadaten:</strong> Informationen zu den abgefragten Shops</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Zweck */}
          <section className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Server className="w-6 h-6 text-brand-blue" />
              <h2 className="text-xl font-semibold text-gray-900">
                Zweck der Datenverarbeitung
              </h2>
            </div>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-brand-blue rounded-full mt-2 flex-shrink-0"></div>
                <span>Bereitstellung des Preisvergleichsdienstes</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-brand-blue rounded-full mt-2 flex-shrink-0"></div>
                <span>Sicherstellung der Stabilität und Sicherheit der Plattform</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-brand-blue rounded-full mt-2 flex-shrink-0"></div>
                <span>Caching und Rate-Limiting zur Optimierung</span>
              </li>
            </ul>
          </section>

          {/* Speicherorte */}
          <section className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Lock className="w-6 h-6 text-brand-blue" />
              <h2 className="text-xl font-semibold text-gray-900">
                Speicherorte & Empfänger
              </h2>
            </div>
            <div className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-brand-green rounded-full"></div>
                  EU-Region
                </h3>
                <p className="text-gray-600">
                  Alle Daten werden in der EU gespeichert (Supabase EU-Region) 
                  und unterliegen dem Schweizer und europäischen Datenschutzrecht.
                </p>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li><strong>Datenbank:</strong> Supabase Postgres (EU-Region)</li>
                <li><strong>Auftragsverarbeiter:</strong> Supabase (mit Datenschutzvereinbarung)</li>
                <li><strong>Keine Weitergabe:</strong> an Werbenetzwerke oder Drittanbieter</li>
              </ul>
            </div>
          </section>

          {/* Speicherdauer */}
          <section className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-6 h-6 text-brand-blue" />
              <h2 className="text-xl font-semibold text-gray-900">
                Speicherdauer
              </h2>
            </div>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-brand-blue rounded-full mt-2 flex-shrink-0"></div>
                <span><strong>Technische Logs:</strong> 14-30 Tage</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-brand-blue rounded-full mt-2 flex-shrink-0"></div>
                <span><strong>Produkt-/Preisdaten:</strong> Laufende Aktualisierung, nur solange erforderlich</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-brand-blue rounded-full mt-2 flex-shrink-0"></div>
                <span><strong>Cache-Daten:</strong> Kurzfristig (meist wenige Stunden)</span>
              </li>
            </ul>
          </section>

          {/* Rechte */}
          <section className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Mail className="w-6 h-6 text-brand-blue" />
              <h2 className="text-xl font-semibold text-gray-900">
                Ihre Rechte
              </h2>
            </div>
            <div className="space-y-4">
              <p className="text-gray-600">
                Sie haben jederzeit das Recht auf:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-gray-600">
                  <div className="w-2 h-2 bg-brand-green rounded-full"></div>
                  <span>Auskunft über Ihre Daten</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <div className="w-2 h-2 bg-brand-green rounded-full"></div>
                  <span>Berichtigung falscher Daten</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <div className="w-2 h-2 bg-brand-green rounded-full"></div>
                  <span>Löschung Ihrer Daten</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <div className="w-2 h-2 bg-brand-green rounded-full"></div>
                  <span>Einschränkung der Verarbeitung</span>
                </div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-600">
                  <strong>Beschwerderecht:</strong> Sie können sich bei der zuständigen 
                  Schweizer Datenschutzstelle beschweren.
                </p>
              </div>
            </div>
          </section>

          {/* Cookies */}
          <section className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-6 h-6 text-brand-blue" />
              <h2 className="text-xl font-semibold text-gray-900">
                Cookies
              </h2>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-600">
                <strong>Keine optionalen Cookies:</strong> Wir verwenden keine Marketing- oder 
                Tracking-Cookies. Nur technisch notwendige Session-Cookies (falls Login implementiert wird).
              </p>
            </div>
          </section>

        </div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Button variant="outline" asChild>
            <Link href="/">Zur Startseite</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/impressum">Impressum</Link>
          </Button>
        </div>

        {/* Contact */}
        <div className="text-center mt-8 p-6 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">
            Fragen zum Datenschutz?
          </h3>
          <p className="text-gray-600 mb-4">
            Kontaktieren Sie uns jederzeit unter:
          </p>
          <a
            href="mailto:info@econa.ch"
            className="inline-flex items-center gap-2 text-brand-blue hover:text-brand-blue/80 font-semibold"
          >
            info@econa.ch
            <Mail className="w-4 h-4" />
          </a>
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
