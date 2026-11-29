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
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'gallery',
      title: 'Multi-Angle 3D & Hardware Gallery',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }]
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
      name: 'sortOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0
    })
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category.title',
      media: 'primaryImage'
    }
  }
});
