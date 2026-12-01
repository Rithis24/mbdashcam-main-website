import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'product',
  title: 'Catalogue Product',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'productCategory' }],
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'modelNumber',
      title: 'Hardware Model Number',
      type: 'string'
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short Description (Card Summary)',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'fullDescription',
      title: 'Full Product Overview',
      type: 'text',
      rows: 5
    }),
    defineField({
      name: 'primaryImage',
      title: 'Primary 3D Studio Render Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string'
        })
      ],
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'gallery',
      title: 'Multi-Angle 3D & Hardware Gallery',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'alt',
              title: 'Alternative Text',
              type: 'string'
            })
          ]
        }
      ]
    }),
    defineField({
      name: 'specs',
      title: 'Verified Hardware Specifications',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'key', title: 'Specification Label', type: 'string' }),
            defineField({ name: 'value', title: 'Value / Rating', type: 'string' })
          ]
        }
      ]
    }),
    defineField({
      name: 'features',
      title: 'Key Operational Features',
      type: 'array',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'brochurePdf',
      title: 'Specification Sheet / Brochure (PDF)',
      type: 'file',
      options: { accept: 'application/pdf' }
    }),
    defineField({
      name: 'demoVideo',
      title: 'Linked Demonstration Video (Video Vault)',
      type: 'reference',
      to: [{ type: 'videoRecord' }],
      description: 'Optional Video Vault record shown on this product detail page.'
    }),
    defineField({
      name: 'demoVideoUrl',
      title: 'Direct Demo Video URL (Optional Override)',
      type: 'url'
    }),
    defineField({
      name: 'relatedProducts',
      title: 'Related Commercial Products (Optional Override)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'product' }] }],
      description: 'Optional curated related products. Leave blank to auto-display products from the same category.'
    }),
    defineField({
      name: 'cardBadgeText',
      title: 'Product Card Right Tag (Optional)',
      type: 'string',
      description: 'Optional tag shown in the top-right corner of product cards (e.g. 12V–24V DC, IP67).'
    }),
    defineField({
      name: 'availabilityLabel',
      title: 'Availability Status Label',
      type: 'string',
      initialValue: 'Available for Commercial Deployment'
    }),
    defineField({
      name: 'showcaseBadgeText',
      title: 'Homepage Showcase Badge Label (Optional)',
      type: 'string'
    }),
    defineField({
      name: 'showcaseBadgeColor',
      title: 'Homepage Showcase Badge Hex Color (Optional)',
      type: 'string'
    }),
    defineField({
      name: 'inStock',
      title: 'Available for Fleet Supply',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'isTrending',
      title: 'Featured in Trending Showcase',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'isNewLaunch',
      title: 'Featured in New Launch Showcase',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'isUpcoming',
      title: 'Featured in Upcoming Solutions',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'seo',
      title: 'Product SEO & Social Sharing Metadata',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'metaTitle', title: 'SEO Page Title', type: 'string' }),
        defineField({ name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 2 }),
        defineField({ name: 'metaKeywords', title: 'SEO Keywords', type: 'string' }),
        defineField({ name: 'ogTitle', title: 'Open Graph Title', type: 'string' }),
        defineField({ name: 'ogDescription', title: 'Open Graph Description', type: 'text', rows: 2 }),
        defineField({ name: 'ogImage', title: 'Social Share Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'canonicalUrl', title: 'Canonical URL (Optional)', type: 'url' }),
        defineField({ name: 'noIndex', title: 'Exclude from Search Engines (noindex)', type: 'boolean', initialValue: false })
      ]
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0
    })
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'sortOrderAsc',
      by: [{ field: 'sortOrder', direction: 'asc' }, { field: 'name', direction: 'asc' }]
    }
  ],
  preview: {
    select: {
      title: 'name',
      categoryTitle: 'category.title',
      published: 'published',
      media: 'primaryImage'
    },
    prepare({ title, categoryTitle, published, media }) {
      const status = published === false ? 'Hidden' : 'Published';
      return {
        title: title || 'Unnamed Product',
        subtitle: `${categoryTitle || 'Uncategorized'} • ${status}`,
        media
      };
    }
  }
});
