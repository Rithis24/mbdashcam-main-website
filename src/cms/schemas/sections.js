import { defineType, defineField } from 'sanity';

// 1. Hero Slider Section
export const heroSliderSection = defineType({
  name: 'heroSliderSection',
  title: 'Hero Banner Slider Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({
      name: 'slides',
      title: 'Hero Slides',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'eyebrow', title: 'Eyebrow Text', type: 'string' }),
            defineField({ name: 'headlineWhite', title: 'Headline (White Text)', type: 'string' }),
            defineField({ name: 'headlineHighlight', title: 'Headline (Cyan Highlight Text)', type: 'string' }),
            defineField({ name: 'subheadline', title: 'Supporting Description', type: 'text', rows: 2 }),
            defineField({ name: 'primaryButtonText', title: 'Primary Button Label', type: 'string', initialValue: 'Explore Products' }),
            defineField({ name: 'primaryButtonLink', title: 'Primary Button Link', type: 'string', initialValue: '/products' }),
            defineField({ name: 'secondaryButtonText', title: 'Secondary Button Label', type: 'string', initialValue: 'Get a Quote' }),
            defineField({ name: 'trustBadge', title: 'Trust Badge Text', type: 'string', initialValue: 'Thoughtful technology for the road ahead' }),
            defineField({ name: 'counter', title: 'Slide Counter (e.g. 01 / 04)', type: 'string' }),
            defineField({ name: 'statusBadge', title: 'Image Status Pill Text', type: 'string' }),
            defineField({ name: 'image', title: 'Slide Background Photo', type: 'image', options: { hotspot: true } })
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
    defineField({ name: 'stats', title: 'Key Statistics Cards', type: 'array', of: [{
      type: 'object',
      fields: [
        defineField({ name: 'number', title: 'Stat Number / Metric', type: 'string' }),
        defineField({ name: 'label', title: 'Stat Description', type: 'string' })
      ]
    }] }),
    defineField({ name: 'image', title: 'About Feature Image', type: 'image', options: { hotspot: true } })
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
    defineField({ name: 'features', title: 'Feature Value Cards', type: 'array', of: [{
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Feature Title', type: 'string' }),
        defineField({ name: 'subtitle', title: 'Short Spec Subtitle', type: 'string' }),
        defineField({ name: 'description', title: 'Feature Description', type: 'text', rows: 2 }),
        defineField({ name: 'icon', title: 'Icon Name', type: 'string', initialValue: 'ShieldCheck' })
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
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Hardware Solutions for Every Vehicle Platform' })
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
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Trending Systems, New Launches & Upcoming Safety Tech' })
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
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Our Valued Channel Partners & Fleet Integrators' })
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
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Recognised by Government & International Quality Standards' })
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
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Real-World Road Testing & Video Showcase' })
  ]
});

// 10. B2B Quotation CTA Section
export const b2bCtaSection = defineType({
  name: 'b2bCtaSection',
  title: 'B2B Fleet Inquiry / Quick Quote CTA Section',
  type: 'object',
  fields: [
    defineField({ name: 'disabled', title: 'Hide Section', type: 'boolean', initialValue: false }),
    defineField({ name: 'heading', title: 'Banner Title', type: 'string', initialValue: 'Equip Your Commercial Fleet with Certified Surveillance' }),
    defineField({ name: 'subheading', title: 'Supporting Text', type: 'text', rows: 2 }),
    defineField({ name: 'buttonText', title: 'CTA Button Label', type: 'string', initialValue: 'Request Fleet Quotation' }),
    defineField({ name: 'secondaryButtonText', title: 'Secondary Button Label', type: 'string', initialValue: 'Contact Direct Support' })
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
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'End-to-End Fleet Surveillance Applications' })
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
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Official Specifications & Installation Guides' })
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
    defineField({ name: 'heading', title: 'Section Title', type: 'string', initialValue: 'Commercial Fleet Installation & Warranty FAQs' })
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
  faqSection
];
