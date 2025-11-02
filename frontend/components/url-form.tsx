"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { urlSchema, type UrlFormData, ALLOWED_DOMAINS } from "@/lib/validators";
import { Search, AlertCircle } from "lucide-react";

interface UrlFormProps {
  className?: string;
}

export function UrlForm({ className }: UrlFormProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Validiere URL mit Zod
      const validatedData = urlSchema.parse({ url: url.trim() });

      // Sende Request an API
      const response = await fetch("/api/resolve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedData),
      });

      const data = await response.json();

      if (data.success && data.productId) {
        // Redirect zur Produktseite
        router.push(`/p/${data.productId}`);
      } else {
        setError(data.error || "Fehler beim Verarbeiten der URL");
      }
    } catch (validationError: any) {
      if (validationError.errors) {
        setError(validationError.errors[0]?.message || "Ungültige URL");
      } else {
        setError("Ein unerwarteter Fehler ist aufgetreten");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={className}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1">
            <Input
              type="url"
              placeholder="Produkt-URL einfügen (z.B. https://www.galaxus.ch/...)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className={`text-base ${error ? "border-red-500" : ""}`}
              disabled={isLoading}
              aria-describedby={error ? "url-error" : undefined}
            />
          </div>
          <Button 
            type="submit" 
            variant="brand" 
            size="lg"
            disabled={isLoading || !url.trim()}
            className="min-w-[120px]"
          >
            {isLoading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
            ) : (
              <>
                <Search className="w-4 h-4 mr-2" />
                Vergleichen
              </>
            )}
          </Button>
        </div>

        {error && (
          <div 
            id="url-error"
            className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700"
            role="alert"
            aria-live="polite"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="text-xs text-gray-500">
          <p className="mb-1">
            <strong>Unterstützte Shops:</strong>
          </p>
          <p>{ALLOWED_DOMAINS.join(" • ")}</p>
        </div>
      </form>
    </div>
  );
}