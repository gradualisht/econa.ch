import { z } from "zod";

// Erlaubte Schweizer Shop-Domains
export const ALLOWED_DOMAINS = [
  "galaxus.ch",
  "digitec.ch", 
  "brack.ch",
  "interdiscount.ch",
  "microspot.ch",
  "melectronics.ch",
] as const;

// URL Validation Schema
export const urlSchema = z.object({
  url: z
    .string()
    .url("Bitte gib eine gültige URL ein")
    .refine((url) => {
      try {
        const parsedUrl = new URL(url);
        const hostname = parsedUrl.hostname.toLowerCase();
        
        // Prüfe ob die Domain oder eine Subdomain davon erlaubt ist
        return ALLOWED_DOMAINS.some(domain => 
          hostname === domain || hostname.endsWith(`.${domain}`)
        );
      } catch {
        return false;
      }
    }, {
      message: `Diese Domain wird nicht unterstützt. Erlaubte Shops: ${ALLOWED_DOMAINS.join(", ")}`,
    }),
});

export type UrlFormData = z.infer<typeof urlSchema>;

// Response Types für API
export interface ResolveResponse {
  success: boolean;
  productId?: string;
  error?: string;
  message?: string;
}

// Hilfsfunktion um Domain aus URL zu extrahieren
export function extractDomain(url: string): string | null {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.hostname.toLowerCase();
  } catch {
    return null;
  }
}

// Prüfe ob URL von unterstütztem Shop ist
export function isSupportedShop(url: string): boolean {
  const domain = extractDomain(url);
  if (!domain) return false;
  
  return ALLOWED_DOMAINS.some(allowedDomain => 
    domain === allowedDomain || domain.endsWith(`.${allowedDomain}`)
  );
}