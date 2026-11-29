import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'corporateEvent',
  title: 'Corporate Event & Expo',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Event Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'badge',
      title: 'Badge Label',
      type: 'string',
      description: 'e.g. TECH EXPO, DEPOT CERTIFICATION, OEM ALLIANCE'
    }),
    defineField({
      name: 'category',
      title: 'Event Category',
      type: 'string',
      description: 'e.g. Industry Exhibition, Depot Training, OEM Conference'
    }),
    defineField({
      name: 'date',
      title: 'Event Date / Milestone Label',
      type: 'string',
      description: 'e.g. Corporate Exhibition, Engineering Depot Workshop, or March 2026'
    }),
    defineField({
      name: 'location',
      title: 'Venue / Hub Location',
      type: 'string'
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text (Accessibility)',
          type: 'string'
        })
      ],
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'gallery',
      title: 'Additional Event Photos',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'caption',
              title: 'Caption / Alt Text',
              type: 'string'
            })
          ]
        }
      ],
      description: 'Optional extra photographs shown inside the event lightbox.'
    }),
    defineField({
      name: 'description',
      title: 'Event Summary',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'highlights',
      title: 'Key Event Highlights',
      type: 'array',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Sort Order',
      type: 'number',
      initialValue: 0
    }),
    defineField({
      name: 'featured',
      title: 'Featured Event',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      description: 'Uncheck to hide this event from the public Event Gallery.',
      initialValue: true
    })
  ],
  orderings: [
    {
      title: 'Display Sort Order',
      name: 'sortOrderAsc',
      by: [
        { field: 'sortOrder', direction: 'asc' },
        { field: '_createdAt', direction: 'desc' }
      ]
    }
  ],
  preview: {
    select: {
      title: 'title',
      location: 'location',
      date: 'date',
      published: 'published',
      media: 'coverImage'
    },
    prepare({ title, location, date, published, media }) {
      const hidden = published === false ? ' [Hidden]' : '';
      return {
        title: title || 'Untitled Event',
        subtitle: `${location || date || 'Corporate Event'}${hidden}`,
        media
      };
    }
  }
});
