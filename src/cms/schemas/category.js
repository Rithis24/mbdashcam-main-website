import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'productCategory',
  title: 'Product Category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Category Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL Identifier)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Short Summary Description',
      type: 'text',
      rows: 2
    }),
    defineField({
      name: 'icon',
      title: 'Lucide Icon Name',
      type: 'string',
      description: 'e.g., Video, Shield, Truck, Bike, Cpu, HardDrive, Disc, Wrench',
      initialValue: 'Video'
    }),
    defineField({
      name: 'coverImage',
      title: 'Category Cover Image / 3D Render',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string'
        })
      ]
    }),
    defineField({
      name: 'browseActionLabel',
      title: 'Homepage Action Button Label (Optional)',
      type: 'string',
      description: 'e.g. Browse Bus Dashcams'
    }),
    defineField({
      name: 'featuredOnHome',
      title: 'Show in Homepage Category Grid',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'seo',
      title: 'Category SEO & Social Sharing Metadata',
      type: 'object',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'metaTitle', title: 'SEO Page Title', type: 'string' }),
        defineField({ name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 2 }),
        defineField({ name: 'ogTitle', title: 'Open Graph Title', type: 'string' }),
        defineField({ name: 'ogDescription', title: 'Open Graph Description', type: 'text', rows: 2 }),
        defineField({ name: 'ogImage', title: 'Social Share Image', type: 'image', options: { hotspot: true } }),
        defineField({ name: 'canonicalUrl', title: 'Canonical URL (Optional)', type: 'url' }),
        defineField({ name: 'noIndex', title: 'Exclude from Search Engines (noindex)', type: 'boolean', initialValue: false })
      ]
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Sort Order',
      type: 'number',
      initialValue: 0
    })
  ],
  orderings: [
    {
      title: 'Sort Order',
      name: 'sortOrderAsc',
      by: [{ field: 'sortOrder', direction: 'asc' }]
    }
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      published: 'published',
      media: 'coverImage'
    },
    prepare({ title, slug, published, media }) {
      const status = published === false ? 'Hidden' : 'Published';
      return {
        title: title || 'Product Category',
        subtitle: `/${slug || ''} • ${status}`,
        media
      };
    }
  }
});
