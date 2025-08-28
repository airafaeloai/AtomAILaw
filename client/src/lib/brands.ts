import { useQuery } from "@tanstack/react-query";

export interface Brand {
  id: string;
  name: string;
  domain: string;
  logo?: string;
  primaryColor: string;
  accentColor: string;
  description?: string;
  isActive: boolean;
}

export function useBrands() {
  return useQuery({
    queryKey: ['/api/brands'],
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useBrandByDomain(domain: string) {
  return useQuery({
    queryKey: ['/api/brands/by-domain', domain],
    enabled: !!domain,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function getCurrentBrand(): Brand | null {
  const hostname = window.location.hostname;
  
  // Default brand configuration
  const defaultBrand: Brand = {
    id: "atomai",
    name: "AtomAI",
    domain: hostname,
    primaryColor: "#1D4ED8", // hsl(214, 84%, 34%)
    accentColor: "#F59E0B",  // hsl(38, 92%, 50%)
    description: "Kancelaria Prawna",
    isActive: true,
  };

  // Brand mappings based on domain
  const brandMappings: Record<string, Partial<Brand>> = {
    "pismoodkomornika.pl": {
      id: "pismo-od-komornika",
      name: "Pismo od Komornika",
      primaryColor: "#DC2626", // Red theme
      accentColor: "#F97316",  // Orange accent
      description: "Profesjonalna pomoc w sprawach komorniczych",
    },
    "pismzsadu.pl": {
      id: "pismo-z-sadu",
      name: "Pismo z Sądu",
      primaryColor: "#7C3AED", // Purple theme
      accentColor: "#EC4899",  // Pink accent
      description: "Wsparcie prawne w sprawach sądowych",
    },
    "atomai.pl": {
      id: "atomai",
      name: "AtomAI",
      primaryColor: "#1D4ED8", // Blue theme (default)
      accentColor: "#F59E0B",  // Amber accent
      description: "Kancelaria Prawna",
    },
  };

  const brandConfig = brandMappings[hostname];
  if (brandConfig) {
    return { ...defaultBrand, ...brandConfig, domain: hostname };
  }

  return defaultBrand;
}

export function applyBrandTheme(brand: Brand) {
  const root = document.documentElement;
  
  // Convert hex to HSL for CSS variables
  const primaryHsl = hexToHsl(brand.primaryColor);
  const accentHsl = hexToHsl(brand.accentColor);
  
  // Update CSS custom properties
  root.style.setProperty('--primary', primaryHsl);
  root.style.setProperty('--accent', accentHsl);
  
  // Update document title and meta description
  document.title = `${brand.name}${brand.description ? ` - ${brand.description}` : ''}`;
  
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription && brand.description) {
    metaDescription.setAttribute('content', brand.description);
  }
}

function hexToHsl(hex: string): string {
  // Remove hash if present
  hex = hex.replace('#', '');
  
  // Parse RGB values
  const r = parseInt(hex.substr(0, 2), 16) / 255;
  const g = parseInt(hex.substr(2, 2), 16) / 255;
  const b = parseInt(hex.substr(4, 2), 16) / 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}
