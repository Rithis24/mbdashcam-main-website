import siteSettings from './siteSettings.js';
import page from './page.js';
import product from './product.js';
import productCategory from './category.js';
import channelPartner from './partner.js';
import testimonial from './testimonial.js';
import certificate from './certificate.js';
import videoRecord from './videoRecord.js';
import downloadItem from './downloadItem.js';
import faqItem from './faqItem.js';
import photoGalleryItem from './photoGalleryItem.js';
import corporateEvent from './corporateEvent.js';
import applicationCase from './applicationCase.js';
import { allSectionTypes } from './sections.js';

export const schemaTypes = [
  siteSettings,
  page,
  product,
  productCategory,
  channelPartner,
  testimonial,
  certificate,
  videoRecord,
  downloadItem,
  faqItem,
  photoGalleryItem,
  corporateEvent,
  applicationCase,
  ...allSectionTypes
];

export default schemaTypes;
