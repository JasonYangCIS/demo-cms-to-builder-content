import type { RegisteredComponent } from "@builder.io/sdk-react";
import { announcementBarBuilder } from "@/components/builder/announcement-bar/announcement-bar.builder";
import { blogCalloutBuilder } from "@/components/builder/blog-callout/blog-callout.builder";
import { blogCtaBuilder } from "@/components/builder/blog-cta/blog-cta.builder";
import { blogTableBuilder } from "@/components/builder/blog-table/blog-table.builder";
import { compareCardsBuilder } from "@/components/builder/compare-cards/compare-cards.builder";
import { faqListBuilder } from "@/components/builder/faq-list/faq-list.builder";
import { heroCenteredBuilder } from "@/components/builder/hero-centered/hero-centered.builder";
import { heroSplitBuilder } from "@/components/builder/hero-split/hero-split.builder";
import { listIconBuilder } from "@/components/builder/list-icon/list-icon.builder";
import { productCardBuilder } from "@/components/builder/product-card/product-card.builder";
import { productGridBuilder } from "@/components/builder/product-grid/product-grid.builder";
import { productGridSelectedBuilder } from "@/components/builder/product-grid-selected/product-grid-selected.builder";
import { sigilForgeBuilder } from "@/components/builder/sigil-forge/sigil-forge.builder";

/**
 * Components editors can use in Builder. Each one lives in
 * components/builder/<name>/ as <name>.tsx (the component) and
 * <name>.builder.ts (its Builder registration: display name and inputs).
 *
 * Names are what Builder stores in content, so renaming one breaks existing
 * entries.
 */
export const customComponents: RegisteredComponent[] = [
  heroCenteredBuilder,
  heroSplitBuilder,
  sigilForgeBuilder,
  listIconBuilder,
  productGridBuilder,
  productCardBuilder,
  productGridSelectedBuilder,
  compareCardsBuilder,
  faqListBuilder,
  announcementBarBuilder,
  blogCalloutBuilder,
  blogCtaBuilder,
  blogTableBuilder,
];
