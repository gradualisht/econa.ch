import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Store, CheckCircle, XCircle, Clock, ExternalLink } from "lucide-react";
import { ALLOWED_DOMAINS } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Unterstützte Shops - econa.ch",
  description: "Übersicht aller unterstützten Schweizer Online-Shops bei econa.ch",
};

// Mock data - in real implementation this would come from API
const shops = [
  {
    name: "Galaxus",
    domain: "galaxus.ch",
    status: "active",
    trustScore: 95,
    categories: ["Elektronik", "Haushalt", "Sport", "Bücher"],
    lastCheck: "2024-09-19T10:30:00Z",
  },
  {
    name: "Digitec",
    domain: "digitec.ch", 
    status: "active",
    trustScore: 94,
    categories: ["Elektronik", "Computer", "Gaming"],
    lastCheck: "2024-09-19T10:25:00Z",
  },
  {
    name: "Brack.ch",
    domain: "brack.ch",
    status: "active", 
    trustScore: 88,
    categories: ["Elektronik", "Büro", "Haushalt"],
    lastCheck: "2024-09-19T10:20:00Z",
  },
  {
    name: "Interdiscount",
    domain: "interdiscount.ch",
    status: "active",
    trustScore: 85,
    categories: ["Elektronik", "Multimedia"],
    lastCheck: "2024-09-19T10:15:00Z",
  },
  {
    name: "Microspot",
    domain: "microspot.ch",
    status: "active",
    trustScore: 87,
    categories: ["Elektronik", "Haushalt", "Garten"],
    lastCheck: "2024-09-19T10:10:00Z",
  },
  {
    name: "melectronics",
    domain: "melectronics.ch",
    status: "active",
    trustScore: 86,
    categories: ["Elektronik", "Multimedia", "Gaming"],
    lastCheck: "2024-09-19T10:05:00Z",
  },
];

function formatLastCheck(dateString: string) {
  const date = new Date(dateString);
  return date.toLocaleString("de-CH", {
    day: "2-digit",
    month: "2-digit", 
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getTrustColor(score: number) {
  if (score >= 90) return "text-green-600 bg-green-50";
  if (score >= 80) return "text-yellow-600 bg-yellow-50";
  return "text-red-600 bg-red-50";
}

export default function ShopsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Unterstützte Shops
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Übersicht aller Schweizer Online-Shops, die von econa.ch unterstützt werden. 
            Wir erweitern unser Netzwerk kontinuierlich.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="text-center p-6 bg-white rounded-lg border border-gray-200">
            <div className="text-3xl font-bold text-brand-blue mb-2">
              {shops.length}
            </div>
            <div className="text-gray-600">Aktive Shops</div>
          </div>
          <div className="text-center p-6 bg-white rounded-lg border border-gray-200">
            <div className="text-3xl font-bold text-brand-green mb-2">
              100%
            </div>
            <div className="text-gray-600">Verfügbarkeit</div>
          </div>
          <div className="text-center p-6 bg-white rounded-lg border border-gray-200">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              24h
            </div>
            <div className="text-gray-600">Update-Intervall</div>
          </div>
        </div>

        {/* Shops Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {shops.map((shop) => (
            <div
              key={shop.domain}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-lg">
                    <Store className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      {shop.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <span>{shop.domain}</span>
                      <a
                        href={`https://${shop.domain}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-blue hover:text-brand-blue/80"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center gap-2">
                  {shop.status === "active" ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500" />
                  )}
                  <span className="text-sm text-gray-600 capitalize">
                    {shop.status === "active" ? "Aktiv" : "Inaktiv"}
                  </span>
                </div>
              </div>

              {/* Trust Score */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    Vertrauenswertung
                  </span>
                  <span className={`text-sm px-2 py-1 rounded-full ${getTrustColor(shop.trustScore)}`}>
                    {shop.trustScore}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-brand-green h-2 rounded-full transition-all"
                    style={{ width: `${shop.trustScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Categories */}
              <div className="mb-4">
                <span className="text-sm font-medium text-gray-700 mb-2 block">
                  Kategorien
                </span>
                <div className="flex flex-wrap gap-2">
                  {shop.categories.map((category) => (
                    <span
                      key={category}
                      className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              {/* Last Check */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Letzter Check: {formatLastCheck(shop.lastCheck)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="bg-blue-50 rounded-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Warum diese Shops?
          </h3>
          <div className="space-y-2 text-gray-700">
            <p>
              • <strong>Vertrauenswürdig:</strong> Alle Shops sind etablierte Schweizer Händler
            </p>
            <p>
              • <strong>Vollständig:</strong> Decken die wichtigsten Produktkategorien ab
            </p>
            <p>
              • <strong>Aktuell:</strong> Preise werden mehrmals täglich aktualisiert
            </p>
            <p>
              • <strong>Transparent:</strong> Keine versteckten Kosten oder Affiliate-Links
            </p>
          </div>
        </div>

        {/* Coming Soon */}
        <div className="text-center bg-gray-50 rounded-lg p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Weitere Shops in Planung
          </h3>
          <p className="text-gray-600 mb-6">
            Wir arbeiten daran, unser Netzwerk kontinuierlich zu erweitern. 
            Haben Sie Wünsche für weitere Shops?
          </p>
          <Button variant="brand" asChild>
            <Link href="mailto:info@econa.ch?subject=Shop-Wunsch">
              Shop vorschlagen
            </Link>
          </Button>
        </div>

        {/* Navigation */}
        <div className="flex justify-center mt-12">
          <Button variant="outline" asChild>
            <Link href="/">Zur Startseite</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
