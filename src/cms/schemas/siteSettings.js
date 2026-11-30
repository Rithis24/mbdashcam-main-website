import { defineType, defineField } from 'sanity';

function createQuickLinkField({ name, title, defaultLabel, defaultSortOrder, urlExample }) {
  return defineField({
    name,
    title,
    type: 'object',
    options: { collapsible: true, collapsed: false },
    fields: [
      defineField({
        name: 'label',
        title: 'Button Label',
        type: 'string',
        initialValue: defaultLabel,
        validation: (Rule) => Rule.required()
      }),
      defineField({
        name: 'url',
        title: 'Destination URL',
        type: 'url',
        description: `Enter a full http(s):// URL (or internal path e.g. /downloads). Leave blank to hide this button. Example: ${urlExample}`,
        validation: (Rule) =>
          Rule.uri({
            allowRelative: true,
            scheme: ['http', 'https']
          })
      }),
      defineField({
        name: 'enabled',
        title: 'Enable Button',
        type: 'boolean',
        description: 'Turn off to hide this button on the homepage.',
        initialValue: true
      }),
      defineField({
        name: 'openInNewTab',
        title: 'Open in New Tab',
        type: 'boolean',
        description: 'Open destination link in a new browser tab.',
        initialValue: true
      }),
      defineField({
        name: 'sortOrder',
        title: 'Display Order',
        type: 'number',
        description: 'Optional display order (lower numbers appear first).',
        initialValue: defaultSortOrder
      })
    ]
  });
}

export default defineType({
  name: 'siteSettings',
  title: 'Global Website Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
      initialValue: 'MB Automotives India',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'legalEntity',
      title: 'Legal Entity Designation',
      type: 'string',
      initialValue: 'MB Automotives India (A Unit of MetroBasket)'
    }),
    defineField({
      name: 'tagline',
      title: 'Corporate Tagline',
      type: 'string',
      initialValue: 'Your Safety, Our Priority'
    }),
    defineField({
      name: 'operatingSince',
      title: 'Operating Since (Year)',
      type: 'number',
      initialValue: 2019
    }),
    defineField({
      name: 'logo',
      title: 'Header Logo',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'logoIcon',
      title: 'Emblem / Favicon Icon',
      type: 'image',
      options: { hotspot: true }
    }),
    defineField({
      name: 'contact',
      title: 'Contact Information',
      type: 'object',
      fields: [
        defineField({ name: 'salesPhone', title: 'Sales Inquiry Phone', type: 'string', initialValue: '+91 93601 01871' }),
        defineField({ name: 'supportPhone', title: 'Technical Support Phone', type: 'string', initialValue: '+91 88381 00080' }),
        defineField({ name: 'salesEmail', title: 'Sales Email', type: 'string', initialValue: 'sales@mbdashcam.com' }),
        defineField({ name: 'supportEmail', title: 'Support Email', type: 'string', initialValue: 'support@mbdashcam.com' }),
        defineField({ name: 'businessHours', title: 'Business Hours', type: 'string', initialValue: 'Monday – Saturday: 9:00 AM – 7:00 PM IST' }),
        defineField({ name: 'emergencySupport', title: 'Emergency Depot Support Note', type: 'string', initialValue: '24/7 Dedicated Depot Fleet Support' })
      ]
    }),
    defineField({
      name: 'headquarters',
      title: 'Registered Headquarters Address',
      type: 'object',
      fields: [
        defineField({ name: 'title', title: 'Facility Title', type: 'string', initialValue: 'Headquarters & Registered Facility' }),
        defineField({ name: 'address', title: 'Street Address', type: 'string', initialValue: '14/145, Niton Estate, Club Road' }),
        defineField({ name: 'city', title: 'City', type: 'string', initialValue: 'Kotagiri' }),
        defineField({ name: 'district', title: 'District', type: 'string', initialValue: 'The Nilgiris' }),
        defineField({ name: 'state', title: 'State', type: 'string', initialValue: 'Tamil Nadu' }),
        defineField({ name: 'pincode', title: 'Postal PIN Code', type: 'string', initialValue: '643217' }),
        defineField({ name: 'country', title: 'Country', type: 'string', initialValue: 'India' }),
        defineField({ name: 'googleMapsUrl', title: 'Google Maps Embed Link', type: 'url' })
      ]
    }),
    defineField({
      name: 'homepageQuickLinks',
      title: 'Homepage Quick Links',
      type: 'object',
      description: 'Manage the Live Web View and Mobile App buttons shown immediately below the header on the homepage. A button is displayed only when enabled and given a valid URL.',
      options: { collapsible: true, collapsed: false },
      fields: [
        createQuickLinkField({
          name: 'liveWebView',
          title: 'Live Web View Button',
          defaultLabel: 'Live Web View',
          defaultSortOrder: 1,
          urlExample: 'https://fleet-portal.example.com'
        }),
        createQuickLinkField({
          name: 'mobileApp',
          title: 'Mobile App Button',
          defaultLabel: 'Mobile App',
          defaultSortOrder: 2,
          urlExample: 'https://play.google.com/store/apps/details?id=...'
        })
      ]
    }),
    defineField({
      name: 'seoDefaults',
      title: 'Default SEO Metadata',
      type: 'object',
      fields: [
        defineField({ name: 'defaultTitle', title: 'Default Browser Title', type: 'string', initialValue: 'MB Automotives India | Commercial Dashcams, MDVR & AI Safety' }),
        defineField({ name: 'defaultDescription', title: 'Default Meta Description', type: 'text', rows: 3 }),
        defineField({ name: 'ogImage', title: 'Default Social Share Image', type: 'image' })
      ]
    })
  ],
  preview: {
    select: {
      title: 'companyName',
      subtitle: 'tagline',
      media: 'logoIcon'
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'Global Website Settings',
        subtitle: subtitle || 'Sitewide company contact & SEO settings',
        media
      };
    }
  }
});
