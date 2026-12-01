import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'downloadItem',
  title: 'Downloadable Document',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Document Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Document Category',
      type: 'string',
      options: {
        list: [
          { title: 'Brochure / Catalogue', value: 'catalogue' },
          { title: 'Official Booklet', value: 'booklet' },
          { title: 'Installation Manual', value: 'manual' },
          { title: 'Specification Sheet', value: 'spec' },
          { title: 'Official Certificate', value: 'certificate' }
        ]
      },
      initialValue: 'catalogue'
    }),
    defineField({
      name: 'file',
      title: 'PDF / Document File',
      type: 'file',
      options: { accept: 'application/pdf' }
    }),
    defineField({
      name: 'externalUrl',
      title: 'External Download URL (Optional if no uploaded file)',
      type: 'url'
    }),
    defineField({
      name: 'badge',
      title: 'Badge Label',
      type: 'string',
      description: 'e.g. OFFICIAL BOOKLET, BROCHURE, MANUAL'
    }),
    defineField({
      name: 'badgeColor',
      title: 'Badge Accent Hex Color (Optional)',
      type: 'string',
      initialValue: '#0284c7'
    }),
    defineField({
      name: 'formatLabel',
      title: 'Format Label',
      type: 'string',
      initialValue: 'PDF'
    }),
    defineField({
      name: 'fileSize',
      title: 'File Size Display (e.g. 4.2 MB)',
      type: 'string'
    }),
    defineField({
      name: 'description',
      title: 'Document Description',
      type: 'text',
      rows: 2
    }),
    defineField({
      name: 'highlights',
      title: 'Key Document Highlights',
      type: 'array',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'version',
      title: 'Document Version (e.g. v2026.1)',
      type: 'string'
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      initialValue: true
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
      by: [{ field: 'sortOrder', direction: 'asc' }, { field: '_createdAt', direction: 'desc' }]
    }
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      version: 'version',
      published: 'published'
    },
    prepare({ title, category, version, published }) {
      const status = published === false ? 'Hidden' : 'Published';
      return {
        title: title || 'Untitled Document',
        subtitle: [category, version, status].filter(Boolean).join(' • ')
      };
    }
  }
});
