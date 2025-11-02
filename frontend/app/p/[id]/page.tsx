import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Truck, Shield, Clock } from "lucide-react";

type Props = {
  params: {
    id: string;
  };
};

export function generateMetadata({ params }: Props): Metadata {
  return {
    title: `Produkt ${params.id} - Preisvergleich | econa.ch`,
    description: "Preisvergleich für Ihr gewähltes Produkt bei Schweizer Online-Shops",
  };
}

// Mock data - in real implementation this would come from API
const mockProduct = {
  id: "mock-product",
  title: "Apple iPhone 15 Pro 128GB Titan Blau",
  brand: "Apple",
  image: "/api/placeholder/300/300",
  offers: [
    {
      shopName: "Galaxus",
      shopDomain: "galaxus.ch",
      price: 1199.00,
      currency: "CHF",
      shipping: 0,
      availability: "Lagernd",
      deliveryTime: "1-2 Werktage",
      url: "https://galaxus.ch/product/12345",
      isBestPrice: true,
    },
    {
      shopName: "Digitec", 
      shopDomain: "digitec.ch",
      price: 1219.00,
      currency: "CHF",
      shipping: 0,
      availability: "Lagernd",
      deliveryTime: "1-2 Werktage", 
      url: "https://digitec.ch/product/67890",
      isBestPrice: false,
    },
    {
      shopName: "Brack.ch",
      shopDomain: "brack.ch", 
      price: 1249.00,
      currency: "CHF",
      shipping: 9.90,
      availability: "2-3 Werktage",
      deliveryTime: "2-3 Werktage",
      url: "https://brack.ch/product/54321",
      isBestPrice: false,
    },
  ]
};

export default function ProductPage({ params }: Props) {
  const bestPrice = Math.min(...mockProduct.offers.map(offer => offer.price + offer.shipping));
  
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Zurück zur Suche
            </Link>
          </Button>
        </div>

        {/* Product Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Product Image */}
            <div className="lg:col-span-1">
              <div className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-gray-400 text-center">
                  <div className="w-16 h-16 mx-auto mb-2 bg-gray-200 rounded-lg flex items-center justify-center">
                    📱
                  </div>
                  <p className="text-sm">Produktbild</p>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <span className="text-sm text-gray-500 font-medium">{mockProduct.brand}</span>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
                  {mockProduct.title}
                </h1>
              </div>

              {/* Best Price Highlight */}
              <div className="bg-gradient-to-r from-brand-green/10 to-brand-blue/10 rounded-lg p-6 mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-brand-green rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                    Bester Preis gefunden
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  CHF {bestPrice.toFixed(2)}
                </div>
                <p className="text-gray-600">
                  Inkl. Versand • Verglichen mit {mockProduct.offers.length} Shops
                </p>
              </div>

              {/* Product ID for debugging */}
              <div className="text-xs text-gray-400 mb-4">
                Produkt-ID: {params.id}
              </div>
            </div>
          </div>
        </div>

        {/* Offers Comparison */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Preisvergleich ({mockProduct.offers.length} Angebote)
            </h2>
          </div>

          <div className="divide-y divide-gray-200">
            {mockProduct.offers.map((offer) => (
              <div key={offer.shopDomain} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  
                  {/* Shop Info */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-bold text-gray-600">
                          {offer.shopName.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{offer.shopName}</h3>
                        <p className="text-sm text-gray-500">{offer.shopDomain}</p>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="lg:col-span-2">
                    <div className="text-xl font-bold text-gray-900">
                      CHF {offer.price.toFixed(2)}
                    </div>
                    {offer.shipping > 0 && (
                      <div className="text-sm text-gray-500">
                        + CHF {offer.shipping.toFixed(2)} Versand
                      </div>
                    )}
                  </div>

                  {/* Total Price */}
                  <div className="lg:col-span-2">
                    <div className="text-lg font-semibold text-gray-900">
                      CHF {(offer.price + offer.shipping).toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-500">Gesamt</div>
                  </div>

                  {/* Availability */}
                  <div className="lg:col-span-2 flex items-center gap-2">
                    <Truck className="w-4 h-4 text-gray-400" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {offer.availability}
                      </div>
                      <div className="text-xs text-gray-500">
                        {offer.deliveryTime}
                      </div>
                    </div>
                  </div>

                  {/* Best Price Badge */}
                  <div className="lg:col-span-1">
                    {offer.isBestPrice && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-brand-green text-white">
                        Bestpreis
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <div className="lg:col-span-2">
                    <Button 
                      variant={offer.isBestPrice ? "brand" : "outline"} 
                      className="w-full" 
                      asChild
                    >
                      <a
                        href={offer.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        Zum Shop
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-6 text-center">
            <Clock className="w-8 h-8 text-brand-blue mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Aktuelle Preise</h3>
            <p className="text-sm text-gray-600">
              Zuletzt aktualisiert vor wenigen Minuten
            </p>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6 text-center">
            <Shield className="w-8 h-8 text-brand-green mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Vertrauenswürdig</h3>
            <p className="text-sm text-gray-600">
              Alle Shops sind verifizierte Schweizer Händler
            </p>
          </div>

          <div className="bg-purple-50 rounded-lg p-6 text-center">
            <ExternalLink className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Direkte Links</h3>
            <p className="text-sm text-gray-600">
              Keine Umwege - direkt zum Shop Ihrer Wahl
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <p className="text-sm text-gray-600 text-center">
            <strong>Hinweis:</strong> Preise können sich zwischen unserem Check und Ihrem Kauf ändern. 
            Verbindlich ist der Preis im jeweiligen Online-Shop. 
            Alle Angaben ohne Gewähr.
          </p>
        </div>
      </div>
    </div>
  );
}
