"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Dictionary, Locale } from "@/i18n";
import { HERO_MEDIA } from "@/data/catalog";

export type NavKey =
  | "new-arrivals"
  | "women"
  | "men"
  | "kids"
  | "footwear"
  | "accessories"
  | "winter-edit"
  | "our-world";

interface MegaMenuProps {
  activeNav: NavKey;
  locale: Locale;
  dict: Dictionary;
  onClose: () => void;
}

interface MenuColumn {
  heading: string;
  links: { label: string; href: string }[];
  secondaryHeading?: string;
  secondaryLinks?: { label: string; href: string }[];
}

interface EditorialHighlight {
  title: string;
  image: string;
  href: string;
}

export function MegaMenu({ activeNav, locale, dict, onClose }: MegaMenuProps) {
  const c = dict.megaMenu.columns;
  const l = dict.megaMenu.links;
  const h = dict.megaMenu.highlights;
  const prefix = `/${locale}`;

  const getConfig = (): {
    columns: MenuColumn[];
    highlights: EditorialHighlight[];
    discoverHref: string;
  } => {
    switch (activeNav) {
      case "women":
        return {
          discoverHref: `${prefix}/collections/women`,
          columns: [
            {
              heading: c.readyToWear,
              links: [
                { label: l.coatsJackets, href: `${prefix}/collections/women?sub=coats-jackets` },
                { label: l.knitwear, href: `${prefix}/collections/women?sub=knitwear` },
                { label: l.blazers, href: `${prefix}/collections/women?sub=blazers` },
                { label: l.dresses, href: `${prefix}/collections/women?sub=dresses` },
                { label: l.trousers, href: `${prefix}/collections/women?sub=trousers` },
                { label: l.allReadyToWear, href: `${prefix}/collections/women` },
              ],
            },
            {
              heading: c.shoes,
              links: [
                { label: l.boots, href: `${prefix}/collections/footwear?sub=boots` },
                { label: l.heels, href: `${prefix}/collections/footwear` },
                { label: l.sneakers, href: `${prefix}/collections/footwear?sub=sneakers` },
                { label: l.allShoes, href: `${prefix}/collections/footwear` },
              ],
              secondaryHeading: c.bags,
              secondaryLinks: [
                { label: l.handbags, href: `${prefix}/collections/accessories?sub=bags` },
                { label: l.crossbody, href: `${prefix}/collections/accessories?sub=bags` },
              ],
            },
            {
              heading: c.accessories,
              links: [
                { label: l.eyewear, href: `${prefix}/collections/accessories?sub=eyewear` },
                { label: l.scarves, href: `${prefix}/collections/accessories?sub=scarves` },
                { label: l.belts, href: `${prefix}/collections/accessories` },
                { label: l.allAccessories, href: `${prefix}/collections/accessories` },
              ],
            },
            {
              heading: c.collections,
              links: [
                { label: l.newArrivals, href: `${prefix}/collections/new-arrivals` },
                { label: l.winterEdit, href: `${prefix}/collections/winter-edit` },
                { label: l.signatureKnit, href: `${prefix}/collections/women?sub=knitwear` },
                { label: l.eveningEdit, href: `${prefix}/collections/women?sub=dresses` },
              ],
            },
          ],
          highlights: [
            {
              title: h.howWeStyle,
              image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/women`,
            },
            {
              title: h.winterSelection,
              image: "https://images.unsplash.com/photo-1668952135120-7d997b1b3778?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/winter-edit`,
            },
            {
              title: h.knitwearEdit,
              image: "https://images.unsplash.com/photo-1608821283760-4c304c7e65f4?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/women?sub=knitwear`,
            },
          ],
        };
      case "men":
        return {
          discoverHref: `${prefix}/collections/men`,
          columns: [
            {
              heading: c.readyToWear,
              links: [
                { label: l.coatsJackets, href: `${prefix}/collections/men?sub=coats-jackets` },
                { label: l.blazers, href: `${prefix}/collections/men?sub=blazers` },
                { label: l.knitwear, href: `${prefix}/collections/men?sub=knitwear` },
                { label: l.shirtsTops, href: `${prefix}/collections/men?sub=shirts` },
                { label: l.allReadyToWear, href: `${prefix}/collections/men` },
              ],
            },
            {
              heading: c.shoes,
              links: [
                { label: l.loafers, href: `${prefix}/collections/footwear?sub=loafers` },
                { label: l.sneakers, href: `${prefix}/collections/footwear?sub=sneakers` },
                { label: l.allShoes, href: `${prefix}/collections/footwear` },
              ],
            },
            {
              heading: c.accessories,
              links: [
                { label: l.eyewear, href: `${prefix}/collections/accessories?sub=eyewear` },
                { label: l.scarves, href: `${prefix}/collections/accessories?sub=scarves` },
                { label: l.allAccessories, href: `${prefix}/collections/accessories` },
              ],
            },
            {
              heading: c.collections,
              links: [
                { label: l.newArrivals, href: `${prefix}/collections/new-arrivals` },
                { label: l.winterEdit, href: `${prefix}/collections/winter-edit` },
              ],
            },
          ],
          highlights: [
            {
              title: h.mensTailoring,
              image: "https://images.unsplash.com/photo-1619603364904-c0498317e145?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/men?sub=coats-jackets`,
            },
            {
              title: h.winterSelection,
              image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/men?sub=blazers`,
            },
            {
              title: h.knitwearEdit,
              image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/men?sub=knitwear`,
            },
          ],
        };
      case "kids":
        return {
          discoverHref: `${prefix}/collections/kids`,
          columns: [
            {
              heading: c.kidsAge,
              links: [
                { label: l.girls, href: `${prefix}/collections/kids?sub=girls` },
                { label: l.boys, href: `${prefix}/collections/kids?sub=boys` },
                { label: l.juniorOuterwear, href: `${prefix}/collections/kids?sub=junior-outerwear` },
                { label: l.juniorKnitwear, href: `${prefix}/collections/kids?sub=junior-knitwear` },
              ],
            },
            {
              heading: c.collections,
              links: [
                { label: l.newArrivals, href: `${prefix}/collections/kids` },
                { label: l.winterEdit, href: `${prefix}/collections/winter-edit` },
              ],
            },
          ],
          highlights: [
            {
              title: h.kidsUniverse,
              image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/kids`,
            },
            {
              title: h.winterSelection,
              image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/kids?sub=junior-outerwear`,
            },
            {
              title: h.howWeStyle,
              image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/kids?sub=girls`,
            },
          ],
        };
      case "our-world":
        return {
          discoverHref: `${prefix}/our-world`,
          columns: [
            {
              heading: c.world,
              links: [
                { label: l.ourStory, href: `${prefix}/our-world` },
                { label: l.boutiques, href: `${prefix}/boutiques` },
                { label: l.craftsmanship, href: `${prefix}/our-world#craft` },
                { label: l.contactCare, href: `${prefix}/contact` },
              ],
            },
            {
              heading: c.collections,
              links: [
                { label: l.winterEdit, href: `${prefix}/collections/winter-edit` },
                { label: l.newArrivals, href: `${prefix}/collections/new-arrivals` },
              ],
            },
          ],
          highlights: [
            {
              title: h.cairoBoutiques,
              image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/boutiques`,
            },
            {
              title: h.howWeStyle,
              image: HERO_MEDIA.editorialWomen,
              href: `${prefix}/our-world`,
            },
            {
              title: h.mensTailoring,
              image: HERO_MEDIA.editorialMen,
              href: `${prefix}/collections/men`,
            },
          ],
        };
      default:
        return {
          discoverHref: `${prefix}/collections/${activeNav}`,
          columns: [
            {
              heading: c.collections,
              links: [
                { label: l.newArrivals, href: `${prefix}/collections/new-arrivals` },
                { label: l.winterEdit, href: `${prefix}/collections/winter-edit` },
                { label: dict.nav.women, href: `${prefix}/collections/women` },
                { label: dict.nav.men, href: `${prefix}/collections/men` },
                { label: dict.nav.kids, href: `${prefix}/collections/kids` },
              ],
            },
            {
              heading: c.shoes,
              links: [
                { label: l.boots, href: `${prefix}/collections/footwear?sub=boots` },
                { label: l.loafers, href: `${prefix}/collections/footwear?sub=loafers` },
                { label: l.sneakers, href: `${prefix}/collections/footwear?sub=sneakers` },
              ],
            },
            {
              heading: c.accessories,
              links: [
                { label: l.handbags, href: `${prefix}/collections/accessories?sub=bags` },
                { label: l.eyewear, href: `${prefix}/collections/accessories?sub=eyewear` },
                { label: l.scarves, href: `${prefix}/collections/accessories?sub=scarves` },
              ],
            },
          ],
          highlights: [
            {
              title: h.winterSelection,
              image: "https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/winter-edit`,
            },
            {
              title: h.mensTailoring,
              image: "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/men`,
            },
            {
              title: h.kidsUniverse,
              image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
              href: `${prefix}/collections/kids`,
            },
          ],
        };
    }
  };

  const config = getConfig();

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="w-full bg-white border-t border-[#e5e5e5] shadow-[0_18px_36px_rgba(0,0,0,0.08)]"
    >
      <div className="w-full grid grid-cols-12">
        {/* Left Navigation Columns — exact white 58% block from reference */}
        <div className="col-span-12 lg:col-span-7 bg-white px-8 xl:px-14 py-9">
          <div
            className="grid gap-8"
            style={{
              gridTemplateColumns: `repeat(${Math.min(config.columns.length, 4)}, minmax(0, 1fr))`,
            }}
          >
            {config.columns.map((col, idx) => (
              <div key={idx} className="space-y-6">
                <div>
                  <h3 className="text-[11px] font-medium uppercase tracking-[1.6px] text-[#262626] mb-4">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="text-[13px] font-light text-[#6f6f6f] hover:text-[#262626] transition-colors duration-150 block"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {col.secondaryHeading && col.secondaryLinks && (
                  <div className="pt-2">
                    <h3 className="text-[11px] font-medium uppercase tracking-[1.6px] text-[#262626] mb-4">
                      {col.secondaryHeading}
                    </h3>
                    <ul className="space-y-2.5">
                      {col.secondaryLinks.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            onClick={onClose}
                            className="text-[13px] font-light text-[#6f6f6f] hover:text-[#262626] transition-colors duration-150 block"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Editorial Highlight Column — exact #fafafa 42% block from reference */}
        <div className="col-span-12 lg:col-span-5 bg-[#fafafa] px-8 py-9 border-s border-[#f2f2f2]">
          <div className="grid grid-cols-3 gap-5">
            {config.highlights.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                onClick={onClose}
                className="group block"
              >
                <p className="text-[11px] font-medium uppercase tracking-[1.4px] text-[#262626] mb-3 truncate">
                  {card.title}
                </p>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f2f2f2] mb-3">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <span className="text-[12px] font-light text-[#262626] group-hover:underline underline-offset-4">
                  {dict.nav.discoverMore}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Full-Width "DISCOVER THE LINE" Bar */}
      <div className="w-full border-t border-[#e5e5e5] bg-white py-4 flex items-center justify-center">
        <Link
          href={config.discoverHref}
          onClick={onClose}
          className="text-[12px] font-normal uppercase tracking-[2.4px] text-[#262626] pb-1.5 border-b border-[#262626] hover:opacity-70 transition-opacity"
        >
          {dict.nav.discoverLine}
        </Link>
      </div>
    </motion.div>
  );
}
