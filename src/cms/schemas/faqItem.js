import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'faqItem',
  title: 'FAQ Question & Answer',
  type: 'document',
  fields: [
    defineField({
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Commercial Dashcams & MDVR', value: 'hardware' },
          { title: 'Power & Thermal Tolerance', value: 'power' },
          { title: 'AI DMS & ADAS', value: 'dms-adas' },
          { title: 'Storage & Loop Writes', value: 'storage' },
          { title: 'Fleet Telematics & 4G CMS', value: 'telematics' },
          { title: 'Depot Installation & Wiring', value: 'installation' },
          { title: 'Warranty & Service Policy', value: 'warranty' }
        ]
      },
      initialValue: 'hardware'
    }),
    defineField({
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      initialValue: true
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
      title: 'Display Sort Order',
      name: 'sortOrderAsc',
      by: [{ field: 'sortOrder', direction: 'asc' }]
    }
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'category',
      published: 'published'
    },
    prepare({ title, subtitle, published }) {
      const status = published === false ? 'Hidden' : 'Published';
      return {
        title: title || 'FAQ',
        subtitle: `${subtitle || 'hardware'} • ${status}`
      };
    }
  }
});
