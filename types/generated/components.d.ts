import type { Schema, Struct } from '@strapi/strapi';

export interface SectionsBuildSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_build_sections';
  info: {
    displayName: 'BuildSection';
    icon: 'tools';
  };
  attributes: {
    ctaLink: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    featureCards: Schema.Attribute.Component<'sections.feature-card', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsContactSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_contact_sections';
  info: {
    displayName: 'ContactSection';
    icon: 'envelope';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    inputPlaceholder: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsFeatureCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_feature_cards';
  info: {
    displayName: 'FeatureCard';
    icon: 'certificate';
  };
  attributes: {
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsGlobalFootprint extends Struct.ComponentSchema {
  collectionName: 'components_sections_global_footprints';
  info: {
    displayName: 'GlobalFootprint';
    icon: 'globe';
  };
  attributes: {
    description: Schema.Attribute.Text;
    mapImage: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsGoSolutionFeature extends Struct.ComponentSchema {
  collectionName: 'components_sections_go_solution_features';
  info: {
    displayName: 'GoSolutionFeature';
    icon: 'check-circle';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsGoSolutionSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_go_solution_sections';
  info: {
    displayName: 'GoSolutionSection';
    icon: 'layer-group';
  };
  attributes: {
    benefits: Schema.Attribute.Component<'shared.simple-text', true>;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'sections.go-solution-feature', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_grids';
  info: {
    displayName: 'Grid';
    icon: 'th';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.feature-item', true>;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    description: '';
    displayName: 'Hero';
    icon: 'layer-group';
  };
  attributes: {
    ctaLink: Schema.Attribute.String;
    ctaText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsList extends Struct.ComponentSchema {
  collectionName: 'components_sections_lists';
  info: {
    displayName: 'List';
    icon: 'list-ul';
  };
  attributes: {
    items: Schema.Attribute.Component<'shared.simple-text', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsLogoGallery extends Struct.ComponentSchema {
  collectionName: 'components_sections_logo_galleries';
  info: {
    description: '';
    displayName: 'LogoGallery';
    icon: 'images';
  };
  attributes: {
    logos: Schema.Attribute.Media<'images', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsPartnerLogos extends Struct.ComponentSchema {
  collectionName: 'components_sections_partner_logos';
  info: {
    displayName: 'PartnerLogos';
    icon: 'handshake';
  };
  attributes: {
    logos: Schema.Attribute.Media<'images', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsPlatformOverview extends Struct.ComponentSchema {
  collectionName: 'components_sections_platform_overviews';
  info: {
    displayName: 'PlatformOverview';
    icon: 'window-maximize';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsProductCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_product_cards';
  info: {
    displayName: 'ProductCard';
    icon: 'credit-card';
  };
  attributes: {
    link: Schema.Attribute.String;
    listItems: Schema.Attribute.Text;
    number: Schema.Attribute.Integer;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsProductSuite extends Struct.ComponentSchema {
  collectionName: 'components_sections_product_suites';
  info: {
    displayName: 'ProductSuite';
    icon: 'briefcase';
  };
  attributes: {
    cards: Schema.Attribute.Component<'sections.product-card', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsStatCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_stat_cards';
  info: {
    displayName: 'StatCard';
    icon: 'sort-numeric-up';
  };
  attributes: {
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsStatsSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_stats_sections';
  info: {
    displayName: 'StatsSection';
    icon: 'chart-bar';
  };
  attributes: {
    cards: Schema.Attribute.Component<'sections.stat-card', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTabItem extends Struct.ComponentSchema {
  collectionName: 'components_sections_tab_items';
  info: {
    displayName: 'TabItem';
    icon: 'folder';
  };
  attributes: {
    benefits: Schema.Attribute.Component<'shared.simple-text', true>;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'shared.feature-item', true>;
    items: Schema.Attribute.Component<'shared.simple-text', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTabs extends Struct.ComponentSchema {
  collectionName: 'components_sections_tabs';
  info: {
    displayName: 'Tabs';
    icon: 'columns';
  };
  attributes: {
    tabs: Schema.Attribute.Component<'sections.tab-item', true>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsTimeline extends Struct.ComponentSchema {
  collectionName: 'components_sections_timelines';
  info: {
    displayName: 'Timeline';
    icon: 'history';
  };
  attributes: {
    items: Schema.Attribute.Component<'sections.timeline-item', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTimelineItem extends Struct.ComponentSchema {
  collectionName: 'components_sections_timeline_items';
  info: {
    displayName: 'TimelineItem';
    icon: 'clock';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    year: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTrustCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_trust_cards';
  info: {
    displayName: 'TrustCard';
    icon: 'shield-alt';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsTrustSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_trust_sections';
  info: {
    displayName: 'TrustSection';
    icon: 'award';
  };
  attributes: {
    cards: Schema.Attribute.Component<'sections.trust-card', true>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsUseCaseCard extends Struct.ComponentSchema {
  collectionName: 'components_sections_use_case_cards';
  info: {
    displayName: 'UseCaseCard';
    icon: 'vial';
  };
  attributes: {
    description: Schema.Attribute.Text & Schema.Attribute.Required;
    logo: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsUseCasesSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_use_cases_sections';
  info: {
    displayName: 'UseCasesSection';
    icon: 'briefcase';
  };
  attributes: {
    cards: Schema.Attribute.Component<'sections.use-case-card', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_items';
  info: {
    displayName: 'FeatureItem';
    icon: 'info-circle';
  };
  attributes: {
    description: Schema.Attribute.Text &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
  };
}

export interface SharedFooterCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_footer_ctas';
  info: {
    displayName: 'FooterCTA';
    icon: 'bullhorn';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.link', false>;
    description: Schema.Attribute.Text &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
  };
}

export interface SharedHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_heroes';
  info: {
    displayName: 'Hero';
    icon: 'image';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    cta: Schema.Attribute.Component<'shared.link', false> &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    description: Schema.Attribute.Blocks &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    heroImage: Schema.Attribute.Media<'images'>;
    subtitle: Schema.Attribute.String &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    allowIndexing: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetPluginOptions<{
        i18n: {
          localized: true;
        };
      }>;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SharedSimpleText extends Struct.ComponentSchema {
  collectionName: 'components_shared_simple_texts';
  info: {
    displayName: 'SimpleText';
    icon: 'text-width';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedStatItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_stat_items';
  info: {
    displayName: 'StatItem';
    icon: 'list-ol';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'sections.build-section': SectionsBuildSection;
      'sections.contact-section': SectionsContactSection;
      'sections.feature-card': SectionsFeatureCard;
      'sections.global-footprint': SectionsGlobalFootprint;
      'sections.go-solution-feature': SectionsGoSolutionFeature;
      'sections.go-solution-section': SectionsGoSolutionSection;
      'sections.grid': SectionsGrid;
      'sections.hero': SectionsHero;
      'sections.list': SectionsList;
      'sections.logo-gallery': SectionsLogoGallery;
      'sections.partner-logos': SectionsPartnerLogos;
      'sections.platform-overview': SectionsPlatformOverview;
      'sections.product-card': SectionsProductCard;
      'sections.product-suite': SectionsProductSuite;
      'sections.stat-card': SectionsStatCard;
      'sections.stats-section': SectionsStatsSection;
      'sections.tab-item': SectionsTabItem;
      'sections.tabs': SectionsTabs;
      'sections.timeline': SectionsTimeline;
      'sections.timeline-item': SectionsTimelineItem;
      'sections.trust-card': SectionsTrustCard;
      'sections.trust-section': SectionsTrustSection;
      'sections.use-case-card': SectionsUseCaseCard;
      'sections.use-cases-section': SectionsUseCasesSection;
      'shared.feature-item': SharedFeatureItem;
      'shared.footer-cta': SharedFooterCta;
      'shared.hero': SharedHero;
      'shared.link': SharedLink;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.simple-text': SharedSimpleText;
      'shared.slider': SharedSlider;
      'shared.stat-item': SharedStatItem;
    }
  }
}
