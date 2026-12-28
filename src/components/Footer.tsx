import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BRANCH_LOCATIONS,
  BRAND,
  CatalogItem,
  PRODUCTS,
  PageRoute,
  SERVICES,
} from '../data/catalog';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSelectItem: (item: CatalogItem) => void;
  onOpenEstimate: (preselectName?: string) => void;
}

export function Footer({ onNavigate, onSelectItem, onOpenEstimate }: FooterProps) {
  return (
    <footer className="bg-[#1F2821] text-[#EBEAE4] border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 pt-16 pb-10">
        {/* Top Row: Brand + Navigation + Branch Addresses */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-28 h-28 rounded-full overflow-hidden border-[3px] border-white/80 bg-[#EAEAEA] shrink-0 shadow-md">
                <img
                  src={BRAND.logo}
                  alt="UNIGROW — Make Your Plants Happy and Healthy"
                  className="w-full h-full object-cover scale-[1.01]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl text-white leading-tight tracking-tight">
                  {BRAND.parent}
                  <sup className="text-xs font-medium text-[#B8C2BA] ml-0.5">&reg;</sup>
                </div>
                <div className="text-xs font-semibold text-[#F08A5B] mt-1 leading-snug">
                  Make Your Plants Happy and Healthy
                </div>
                <div className="text-[11px] text-[#B8C2BA] mt-1">
                  {BRAND.tagline} · Est. {BRAND.established}
                </div>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm mb-6">
              Landscape architecture, irrigation engineering, garden maintenance, retail nursery supplies, and global cocopeat &amp; organic input exports built on a decade of horticultural rigor.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => onOpenEstimate()}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#1F2821] hover:bg-[#EFECE6] text-xs font-semibold transition-colors cursor-pointer"
              >
                Request Estimate
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#7FD99B]" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-2">
            <h3 className="font-editorial text-lg text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'about')} className="hover:text-white transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'projects')} className="hover:text-white transition-colors cursor-pointer">
                  Our Projects
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('exports')} className="hover:text-white transition-colors cursor-pointer">
                  Global Exports
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home', 'blog')} className="hover:text-white transition-colors cursor-pointer">
                  Insights &amp; Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services & Key Products */}
          <div className="lg:col-span-3">
            <h3 className="font-editorial text-lg text-white mb-4">
              Services &amp; Catalog
            </h3>
            <div className="grid grid-cols-1 gap-2 text-sm text-white/70">
              {SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => onSelectItem(srv)}
                  className="text-left hover:text-white transition-colors cursor-pointer"
                >
                  {srv.name}
                </button>
              ))}
              {PRODUCTS.slice(0, 4).map((prd) => (
                <button
                  key={prd.id}
                  onClick={() => onSelectItem(prd)}
                  className="text-left hover:text-white transition-colors cursor-pointer"
                >
                  {prd.name}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-editorial text-lg text-white mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-sm text-white/75">
              <a
                href={`tel:${BRAND.phoneHref}`}
                className="flex items-start gap-2.5 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F08A5B] mt-0.5 shrink-0" />
                <span>{BRAND.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-2.5 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#F08A5B] mt-0.5 shrink-0" />
                <span>{BRAND.email}</span>
              </a>
              <a
                href={`mailto:${BRAND.exportEmail}`}
                className="flex items-start gap-2.5 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#7FD99B] mt-0.5 shrink-0" />
                <span>{BRAND.exportEmail} (Exports)</span>
              </a>
              <div className="pt-2 text-xs text-white/60">
                Serving residential, commercial &amp; agricultural export partners from {BRAND.headCity}.
              </div>
            </div>
          </div>
        </div>

        {/* Locations Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-b border-white/10">
          {BRANCH_LOCATIONS.map((loc) => (
            <div key={loc.id} className="space-y-1.5 rounded-2xl bg-white/[0.04] border border-white/10 p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B8C2BA]">
                <MapPin className="w-3.5 h-3.5 text-[#F08A5B] shrink-0" />
                {loc.label}
              </div>
              <div className="font-editorial text-lg text-white">{loc.name}</div>
              <p className="text-xs text-white/65 leading-relaxed">{loc.address}</p>
              <div className="text-[11px] text-white/55 tabular-nums pt-1">
                {loc.hours} · {loc.phone}
              </div>
            </div>
          ))}
        </div>

        {/* Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.parent}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button onClick={() => onNavigate('exports')} className="hover:text-white transition-colors cursor-pointer">
              Export Terms
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
              Site Consultation Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
