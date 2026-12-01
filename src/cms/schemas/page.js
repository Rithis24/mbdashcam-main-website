import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'page',
  title: 'Visual Pages',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Page URL Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'isSystemRoute',
      title: 'Is Critical System Route',
      type: 'boolean',
      description: 'System routes like Home, Products, Contact cannot be deleted by mistake',
      initialValue: false
    }),
    defineField({
      name: 'seo',
      title: 'Page SEO & Social Sharing Metadata',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: 'metaTitle', title: 'Browser Meta Title', type: 'string' }),
        defineField({ name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 3 }),
        defineField({ name: 'metaKeywords', title: 'Meta Keywords (Optional)', type: 'string' }),
        defineField({ name: 'canonicalUrl', title: 'Canonical URL (Optional Override)', type: 'url' }),
        defineField({ name: 'ogTitle', title: 'Open Graph Title (Optional)', type: 'string' }),
        defineField({ name: 'ogDescription', title: 'Open Graph Description (Optional)', type: 'text', rows: 2 }),
        defineField({
          name: 'ogImage',
          title: 'Social Share Image (Open Graph)',
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({ name: 'alt', title: 'Image Alternative Text', type: 'string' })
          ]
        }),
        defineField({ name: 'noIndex', title: 'Exclude from Search Engines (noindex)', type: 'boolean', initialValue: false })
      ]
    }),
    defineField({
      name: 'sections',
      title: 'Visual Page Sections (Ordered)',
      description: 'Drag and drop to rearrange, toggle visibility, or add visual section components',
      type: 'array',
      of: [
        { type: 'heroSliderSection' },
        { type: 'aboutSection' },
        { type: 'whyChooseUsSection' },
        { type: 'reviewsSection' },
        { type: 'productCategoryGridSection' },
        { type: 'productShowcaseSection' },
        { type: 'channelPartnersSection' },
        { type: 'certificatesSection' },
        { type: 'videoGallerySection' },
        { type: 'b2bCtaSection' },
        { type: 'applicationsSection' },
        { type: 'downloadsSection' },
        { type: 'faqSection' },
        { type: 'pageBannerSection' },
        { type: 'statsBandSection' },
        { type: 'pillarsGridSection' },
        { type: 'ctaBannerSection' },
        { type: 'warrantyPolicySection' },
        { type: 'contactSection' }
      ]
    })
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'slug.current'
    }
  }
});
