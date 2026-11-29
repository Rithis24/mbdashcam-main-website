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
          { title: 'Installation Manual', value: 'manual' },
          { title: 'Specification Sheet', value: 'spec' },
          { title: 'Official Certificate', value: 'certificate' }
        ]
      },
      initialValue: 'catalogue'
    }),
    defineField({
      name: 'file',
      title: 'PDF File',
      type: 'file',
      options: { accept: 'application/pdf' },
      validation: (Rule) => Rule.required()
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
      name: 'version',
      title: 'Document Version (e.g. v2026.1)',
      type: 'string'
    })
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      version: 'version'
    },
    prepare({ title, category, version }) {
      return {
        title: title || 'Untitled Document',
        subtitle: [category, version].filter(Boolean).join(' • ')
      };
    }
  }
});
