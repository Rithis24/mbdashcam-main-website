import { defineType, defineField } from 'sanity';

// 1. Hero Slider Section
export const heroSliderSection = defineType({
  name: 'heroSliderSection',
  title: 'Hero Banner Slider Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'autoplay', title: 'Enable Automatic Sliding', type: 'boolean', initialValue: true }),
    defineField({
      name: 'autoplayInterval',
      title: 'Slide Interval (Seconds)',
      type: 'number',
      initialValue: 5.5,
      validation: (Rule) => Rule.min(2).max(30)
    }),
    defineField({ name: 'pauseOnHover', title: 'Pause on Hover', type: 'boolean', initialValue: true }),
    defineField({ name: 'showArrows', title: 'Show Previous/Next Arrows', type: 'boolean', initialValue: true }),
    defineField({ name: 'showDots', title: 'Show Slide Navigation', type: 'boolean', initialValue: true }),
    defineField({
      name: 'slides',
      title: 'Hero Slides',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'enabled', title: 'Show This Slide', type: 'boolean', initialValue: true }),
            defineField({ name: 'eyebrow', title: 'Eyebrow Text', type: 'string' }),
            defineField({ name: 'headlineWhite', title: 'Headline (White Text)', type: 'string' }),
            defineField({ name: 'headlineHighlight', title: 'Headline (Cyan Highlight Text)', type: 'string' }),
            defineField({ name: 'subheadline', title: 'Supporting Description', type: 'text', rows: 2 }),
            defineField({ name: 'primaryButtonText', title: 'Primary Button Label', type: 'string', initialValue: 'Explore Products' }),
            defineField({ name: 'primaryButtonLink', title: 'Primary Button Link', type: 'string', initialValue: '/products' }),
            defineField({ name: 'secondaryButtonText', title: 'Secondary Button Label', type: 'string', initialValue: 'Get a Quote' }),
            defineField({ name: 'secondaryButtonLink', title: 'Secondary Button Link (Optional URL — leave blank for Quote Modal)', type: 'string' }),
            defineField({ name: 'trustBadge', title: 'Trust Badge Text', type: 'string', initialValue: 'Thoughtful technology for the road ahead' }),
            defineField({ name: 'counter', title: 'Slide Counter (e.g. 01 / 04)', type: 'string' }),
            defineField({ name: 'statusBadge', title: 'Image Status Pill Text', type: 'string' }),
            defineField({
              name: 'image',
              title: 'Slide Visual / Background Image',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
            }),
            defineField({
              name: 'foregroundImage',
              title: 'Foreground Overlay Image (Optional)',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
            })
          ]
        }
      ]
    })
  ]
});

// 2. About Us Section
export const aboutSection = defineType({
  name: 'aboutSection',
  title: 'About Us Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'ENGINEERING TRUST & ROAD SAFETY' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Committed to Safer Roads Through Intelligent Vehicle Surveillance' }),
    defineField({ name: 'paragraph1', title: 'Main Description Paragraph', type: 'text', rows: 4 }),
    defineField({ name: 'paragraph2', title: 'Secondary Description Paragraph', type: 'text', rows: 4 }),
    defineField({ name: 'paragraph3', title: 'Third Description Paragraph (Optional)', type: 'text', rows: 3 }),
    defineField({ name: 'primaryButtonText', title: 'Primary CTA Button Text', type: 'string', initialValue: 'Read Full Company Profile' }),
    defineField({ name: 'primaryButtonLink', title: 'Primary CTA Link', type: 'string', initialValue: '/about' }),
    defineField({ name: 'secondaryButtonText', title: 'Secondary CTA Button Text', type: 'string', initialValue: 'Explore Hardware Range' }),
    defineField({ name: 'secondaryButtonLink', title: 'Secondary CTA Link', type: 'string', initialValue: '/products' }),
    defineField({ name: 'creedLabel', title: 'Tagline Card Label', type: 'string', initialValue: 'CORPORATE CREED' }),
    defineField({ name: 'stats', title: 'Key Statistics Cards', type: 'array', of: [{
      type: 'object',
      fields: [
        defineField({ name: 'number', title: 'Stat Number / Metric', type: 'string' }),
        defineField({ name: 'label', title: 'Stat Description', type: 'string' })
      ]
    }] }),
    defineField({
      name: 'image',
      title: 'About Feature Image',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
    })
  ]
});

// 3. Why Choose Us Section
export const whyChooseUsSection = defineType({
  name: 'whyChooseUsSection',
  title: 'Why Choose Us Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'COMMERCIAL FLEET ADVANTAGES' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Engineered for India’s Toughest Highway Routes' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 }),
    defineField({ name: 'features', title: 'Feature Value Cards', type: 'array', of: [{
      type: 'object',
      fields: [
        defineField({ name: 'enabled', title: 'Show This Feature', type: 'boolean', initialValue: true }),
        defineField({ name: 'title', title: 'Feature Title', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Short Spec Subtitle', type: 'string' }),
        defineField({ name: 'description', title: 'Feature Description', type: 'text', rows: 2 }),
        defineField({ name: 'icon', title: 'Lucide Icon Name', type: 'string', initialValue: 'ShieldCheck' }),
        defineField({
          name: 'image',
          title: 'Optional Custom Feature Image',
          type: 'image',
          options: { hotspot: true },
          fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
        })
      ]
    }] })
  ]
});

// 4. Reviews & Ratings Section
export const reviewsSection = defineType({
  name: 'reviewsSection',
  title: 'Customer Reviews & Ratings Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'VERIFIED COMMERCIAL FLEET EVALUATIONS' }),
    defineField({ name: 'heading', title: 'Section Heading', type: 'string', initialValue: 'Customer Reviews & Ratings' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 }),
    defineField({
      name: 'autoplay',
      title: 'Enable Automatic Sliding',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'autoplayInterval',
      title: 'Automatic Slide Interval (Seconds)',
      type: 'number',
      description: 'Seconds between automatic slide transitions (2–30 seconds).',
      initialValue: 5,
      validation: (Rule) => Rule.min(2).max(30)
    }),
    defineField({
      name: 'pauseOnHover',
      title: 'Pause Automatic Sliding on Hover',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'showArrows',
      title: 'Show Navigation Arrows',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'showDots',
      title: 'Show Pagination Dots',
      type: 'boolean',
      initialValue: true
    })
  ]
});

// 5. Product Category Grid Section
export const productCategoryGridSection = defineType({
  name: 'productCategoryGridSection',
  title: 'Product Category Browse Grid',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'EXPLORE PRODUCT CATEGORIES' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Hardware Solutions for Every Vehicle Platform' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 }),
    defineField({
      name: 'useCmsCategories',
      title: 'Load Automatically from Published Product Categories',
      type: 'boolean',
      description: 'When enabled and no manual cards are defined below, displays featured Product Categories directly from Sanity.',
      initialValue: true
    }),
    defineField({
      name: 'categories',
      title: 'Custom Category Browse Boxes (Optional Override)',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
          defineField({ name: 'title', title: 'Category Title', type: 'string' }),
          defineField({ name: 'description', title: 'Short Description', type: 'text', rows: 2 }),
          defineField({ name: 'link', title: 'Destination Route / URL', type: 'string', initialValue: '/products' }),
          defineField({ name: 'actionLabel', title: 'Action Link Text', type: 'string', initialValue: 'Browse Category' }),
          defineField({ name: 'icon', title: 'Lucide Icon Name', type: 'string', initialValue: 'Video' }),
          defineField({
            name: 'image',
            title: 'Box 3D / Hardware Image',
            type: 'image',
            options: { hotspot: true },
            fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
          })
        ]
      }]
    })
  ]
});

// 6. Product Showcase Section (Trending / New / Upcoming)
export const productShowcaseSection = defineType({
  name: 'productShowcaseSection',
  title: '3D Products Showcase Tabs',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'INNOVATION & 3D STUDIO RENDERS' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Trending Systems, New Launches & Upcoming Safety Tech' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 }),
    defineField({ name: 'displayCount', title: 'Max Cards per Tab', type: 'number', initialValue: 3, validation: (Rule) => Rule.min(1).max(12) }),
    defineField({ name: 'trendingTabLabel', title: 'Trending Tab Label', type: 'string', initialValue: 'Trending Now' }),
    defineField({ name: 'newLaunchTabLabel', title: 'New Launch Tab Label', type: 'string', initialValue: 'New Launch' }),
    defineField({ name: 'upcomingTabLabel', title: 'Upcoming Tab Label', type: 'string', initialValue: 'Upcoming Products' }),
    defineField({
      name: 'trendingProducts',
      title: 'Manual Trending Products (Optional Override)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'product' }] }]
    }),
    defineField({
      name: 'newLaunchProducts',
      title: 'Manual New Launch Products (Optional Override)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'product' }] }]
    }),
    defineField({
      name: 'upcomingProducts',
      title: 'Manual Upcoming Products (Optional Override)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'product' }] }]
    })
  ]
});

// 7. Channel Partners Section
export const channelPartnersSection = defineType({
  name: 'channelPartnersSection',
  title: 'Channel Partners & OEM Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'OEM & TRANSIT ALLIANCES' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Our Valued Channel Partners & Fleet Integrators' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 }),
    defineField({ name: 'maxDisplayCount', title: 'Max Partners Displayed (Optional)', type: 'number' })
  ]
});

// 8. Certificates Section
export const certificatesSection = defineType({
  name: 'certificatesSection',
  title: 'Certificates & Standards Ticker Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'QUALITY & COMPLIANCE' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Recognised by Government & International Quality Standards' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 }),
    defineField({ name: 'maxDisplayCount', title: 'Max Certificates Displayed (Optional)', type: 'number' })
  ]
});

// 9. Video Gallery Section
export const videoGallerySection = defineType({
  name: 'videoGallerySection',
  title: 'Video Highlights & Vault Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'FIELD EVIDENCE & DEMONSTRATION' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Real-World Road Testing & Video Showcase' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 }),
    defineField({ name: 'archiveEyebrow', title: 'Media Archive Sub-Eyebrow', type: 'string', initialValue: 'OFFICIAL MEDIA ARCHIVE' }),
    defineField({ name: 'archiveHeading', title: 'Media Archive Sub-Heading', type: 'string', initialValue: 'Products, People & Field Milestones' }),
    defineField({ name: 'archiveSubtitle', title: 'Media Archive Description', type: 'text', rows: 2 }),
    defineField({ name: 'archiveCtaText', title: 'Archive Footer CTA Text', type: 'string', initialValue: 'Explore Complete Media & Field Vault' }),
    defineField({ name: 'archiveCtaLink', title: 'Archive Footer CTA Link', type: 'string', initialValue: '/gallery' }),
    defineField({
      name: 'archiveCards',
      title: 'Archive Highlight Cards (Optional Override)',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
          defineField({ name: 'badge', title: 'Top Left Badge', type: 'string' }),
          defineField({ name: 'title', title: 'Card Title', type: 'string' }),
          defineField({ name: 'description', title: 'Card Description', type: 'text', rows: 2 }),
          defineField({ name: 'buttonText', title: 'Button Text', type: 'string' }),
          defineField({ name: 'link', title: 'Destination Path', type: 'string' }),
          defineField({ name: 'isVideoHub', title: 'Is Video Hub Card (Show Video Icon & Count)', type: 'boolean', initialValue: false }),
          defineField({
            name: 'image',
            title: 'Card Cover Image',
            type: 'image',
            options: { hotspot: true },
            fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
          })
        ]
      }]
    })
  ]
});

// 10. B2B Quotation CTA Section
export const b2bCtaSection = defineType({
  name: 'b2bCtaSection',
  title: 'B2B Fleet Inquiry / Quick Quote CTA Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'B2B ENTERPRISE & GOVERNMENT SUPPLY' }),
    defineField({ name: 'heading', title: 'Banner Title', type: 'string', initialValue: 'Equip Your Commercial Fleet with Certified Surveillance' }),
    defineField({ name: 'subheading', title: 'Supporting Text', type: 'text', rows: 2 }),
    defineField({ name: 'buttonText', title: 'Primary Phone CTA Label', type: 'string', initialValue: 'Call Fleet Sales' }),
    defineField({ name: 'secondaryButtonText', title: 'Secondary Document Button Label', type: 'string', initialValue: 'Download Company Booklet (PDF)' }),
    defineField({ name: 'secondaryButtonUrl', title: 'Secondary Document URL Override (Optional)', type: 'string' }),
    defineField({
      name: 'secondaryDocument',
      title: 'Linked Download Document (Optional)',
      type: 'reference',
      to: [{ type: 'downloadItem' }]
    }),
    defineField({ name: 'formHeading', title: 'Quick Form Title', type: 'string', initialValue: 'Request Fleet Quotation' }),
    defineField({ name: 'formSubheading', title: 'Quick Form Subtitle', type: 'string', initialValue: 'Receive customized corporate quotation within 24 hours.' }),
    defineField({ name: 'submitButtonText', title: 'Quick Form Submit Label', type: 'string', initialValue: 'Get Official Quotation' }),
    defineField({
      name: 'fleetSizeOptions',
      title: 'Fleet Size Dropdown Options',
      type: 'array',
      of: [{ type: 'string' }]
    })
  ]
});

// 11. Applications Section
export const applicationsSection = defineType({
  name: 'applicationsSection',
  title: 'Fleet Applications Grid Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'COMMERCIAL DEPLOYMENT' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'End-to-End Fleet Surveillance Applications' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 })
  ]
});

// 12. Downloads Section
export const downloadsSection = defineType({
  name: 'downloadsSection',
  title: 'Technical Downloads Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'DOCUMENTATION & MANUALS' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Official Specifications & Installation Guides' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 })
  ]
});

// 13. FAQ Section
export const faqSection = defineType({
  name: 'faqSection',
  title: 'FAQ Accordion Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', initialValue: 'FREQUENTLY ASKED QUESTIONS' }),
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Commercial Fleet Installation & Warranty FAQs' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 })
  ]
});

// 14. Inner Page Hero / Banner Section
export const pageBannerSection = defineType({
  name: 'pageBannerSection',
  title: 'Page Header Banner',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Banner', type: 'boolean', initialValue: false }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'heading', title: 'Main H1 Heading', type: 'string' }),
    defineField({ name: 'subtitle', title: 'Introductory Subtitle', type: 'text', rows: 3 }),
    defineField({ name: 'searchPlaceholder', title: 'Search Input Placeholder (if page has search)', type: 'string' })
  ]
});

// 15. Inner Page Stats / KPI Band
export const statsBandSection = defineType({
  name: 'statsBandSection',
  title: 'KPI Metrics & Highlights Strip',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({
      name: 'items',
      title: 'KPI / Metric Cards',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'title', title: 'Metric / Value', type: 'string' }),
          defineField({ name: 'subtitle', title: 'Label / Subtitle', type: 'string' }),
          defineField({ name: 'icon', title: 'Lucide Icon Name', type: 'string', initialValue: 'Award' }),
          defineField({ name: 'dataCount', title: 'Numeric Count (Optional animation)', type: 'string' }),
          defineField({ name: 'dataSuffix', title: 'Numeric Suffix (e.g. +)', type: 'string' })
        ]
      }]
    })
  ]
});

// 16. Reusable Pillars / Cards Grid (About Pillars, Lab Benches, Network Layers, Benchmarks)
export const pillarsGridSection = defineType({
  name: 'pillarsGridSection',
  title: 'Feature / Capability Cards Grid',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'sectionKey', title: 'Target Block Key (optional, e.g. pillars, ecosystem, layers, labs, benchmarks, links)', type: 'string' }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'heading', title: 'Section Heading', type: 'string' }),
    defineField({ name: 'subtitle', title: 'Section Subtitle', type: 'text', rows: 2 }),
    defineField({
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
          defineField({ name: 'badge', title: 'Badge / Spec Tag', type: 'string' }),
          defineField({ name: 'title', title: 'Card Title', type: 'string' }),
          defineField({ name: 'description', title: 'Card Description', type: 'text', rows: 3 }),
          defineField({ name: 'highlightLeft', title: 'Footer Left Highlight (Optional)', type: 'string' }),
          defineField({ name: 'highlightRight', title: 'Footer Right Highlight (Optional)', type: 'string' }),
          defineField({ name: 'icon', title: 'Lucide Icon Name', type: 'string', initialValue: 'ShieldCheck' }),
          defineField({
            name: 'image',
            title: 'Optional Card Image',
            type: 'image',
            options: { hotspot: true },
            fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
          }),
          defineField({ name: 'buttonText', title: 'Button Label (Optional)', type: 'string' }),
          defineField({ name: 'linkUrl', title: 'Destination Link (Optional)', type: 'string' }),
          defineField({ name: 'documentRef', title: 'Linked Download PDF (Optional)', type: 'reference', to: [{ type: 'downloadItem' }] })
        ]
      }]
    })
  ]
});

// 17. Reusable CTA / Software / Dealership Banner Section
export const ctaBannerSection = defineType({
  name: 'ctaBannerSection',
  title: 'CTA / Promotion Banner Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'badge', title: 'Badge Text', type: 'string' }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({ name: 'subtitle', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'bullets', title: 'Bullet Highlights', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'sideTitle', title: 'Right Card Title', type: 'string' }),
    defineField({ name: 'sideDescription', title: 'Right Card Description', type: 'text', rows: 2 }),
    defineField({ name: 'primaryButtonText', title: 'Primary Button Label', type: 'string' }),
    defineField({ name: 'primaryButtonLink', title: 'Primary Button Link (Optional)', type: 'string' }),
    defineField({ name: 'secondaryButtonText', title: 'Secondary Button Label', type: 'string' }),
    defineField({ name: 'secondaryButtonLink', title: 'Secondary Button Link', type: 'string' })
  ]
});

// 18. Warranty Page Policy & Instructions Section
export const warrantyPolicySection = defineType({
  name: 'warrantyPolicySection',
  title: 'Warranty Terms, Instructions & Status Copy',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'registerTabLabel', title: 'Registration Tab Label', type: 'string', initialValue: 'Register Product Warranty' }),
    defineField({ name: 'checkTabLabel', title: 'Status Check Tab Label', type: 'string', initialValue: 'Check Registration Status' }),
    defineField({ name: 'policyHeading', title: 'Warranty Terms Heading', type: 'string', initialValue: 'Warranty Terms & Verification Guidelines' }),
    defineField({ name: 'policyDescription', title: 'Warranty Terms Intro', type: 'text', rows: 3 }),
    defineField({ name: 'coverageTerms', title: 'Coverage & Terms Bullet Points', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'instructions', title: 'Registration Instructions', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'supportingDocument', title: 'Supporting Warranty Document (PDF)', type: 'reference', to: [{ type: 'downloadItem' }] }),
    defineField({ name: 'supportingDocLabel', title: 'Supporting Document Button Label', type: 'string' }),
    defineField({ name: 'lookupNotice', title: 'Status Lookup Note', type: 'text', rows: 2 })
  ]
});

// 19. Contact Form & Map Section Copy
export const contactSection = defineType({
  name: 'contactSection',
  title: 'Contact Form & Locations Labels',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'formEyebrow', title: 'Form Eyebrow', type: 'string', initialValue: 'SEND US A MESSAGE' }),
    defineField({ name: 'formHeading', title: 'Form Heading', type: 'string', initialValue: 'Commercial & Fleet Inquiry' }),
    defineField({ name: 'formSubtitle', title: 'Form Subtitle', type: 'text', rows: 2 }),
    defineField({ name: 'submitButtonText', title: 'Submit Button Text', type: 'string', initialValue: 'Send Commercial Inquiry' }),
    defineField({ name: 'successTitle', title: 'Success Heading', type: 'string', initialValue: 'Inquiry Received Successfully' }),
    defineField({ name: 'successMessage', title: 'Success Message', type: 'text', rows: 2 }),
    defineField({ name: 'infoCardTitle', title: 'Address Panel Title', type: 'string', initialValue: 'Facility Addresses & Telephones' }),
    defineField({
      name: 'subjectOptions',
      title: 'Inquiry Subject Dropdown Options',
      type: 'array',
      of: [{ type: 'string' }]
    })
  ]
});

export const allSectionTypes = [
  heroSliderSection,
  aboutSection,
  whyChooseUsSection,
  reviewsSection,
  productCategoryGridSection,
  productShowcaseSection,
  channelPartnersSection,
  certificatesSection,
  videoGallerySection,
  b2bCtaSection,
  applicationsSection,
  downloadsSection,
  faqSection,
  pageBannerSection,
  statsBandSection,
  pillarsGridSection,
  ctaBannerSection,
  warrantyPolicySection,
  contactSection
];
