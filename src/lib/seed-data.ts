export interface CategorySeed {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  imageUrl: string | null;
  illustrationKey: string;
  displayOrder: number;
  isFeatured: boolean;
  seoTitle: string;
  seoDescription: string;
}

export interface ProductSeed {
  slug: string;
  categorySlug: string;
  name: string;
  skuCode: string;
  shortDescription: string;
  description: string;
  images: Array<{ url: string; alt: string }>;
  fabricOptions: string[];
  colors: Array<{ name: string; hex: string }>;
  sizes: string[];
  customizationOptions: string[];
  brandingOptions: string[];
  moq: number | null;
  moqUnit: string;
  moqNote: string;
  manufacturingSpecs: Record<string, string>;
  isFeatured: boolean;
  displayOrder: number;
}

export const DEFAULT_COMPANY_SETTINGS = {
  companyName: 'Nexora International Exports',
  tagline: 'Your Product Team in India.',
  businessEmail: 'info@nexoraexports.com',
  whatsappNumber: '+91 98765 43210',
  phoneDisplay: '+91 98765 43210',
  addressLine: 'Manufacturing & Export Desk (Update address in Admin Settings)',
  cityState: 'India',
  country: 'India',
  linkedinUrl: '',
  instagramUrl: '',
  youtubeUrl: '',
  facebookUrl: '',
  notificationEmails: [] as string[],
  ga4MeasurementId: '',
  gscVerificationCode: '',
  turnstileSiteKey: '',
};

export const SEED_CATEGORIES: CategorySeed[] = [
  {
    slug: 't-shirts-polo-shirts',
    name: 'T-Shirts & Polo Shirts',
    shortDescription: 'Combed cotton, pique knit, and blended jersey styles tailored for retail and corporate programs.',
    description:
      'Bulk manufacturing of crew-neck T-shirts, V-neck tees, and pique polo shirts in India. Available in single jersey, interlock, and honeycomb pique knit structures with full dye-lot consistency and custom trim options.',
    imageUrl: '/images/about-shirts-rack.jpg',
    illustrationKey: 'polo',
    displayOrder: 1,
    isFeatured: true,
    seoTitle: 'T-Shirts & Polo Shirts Manufacturer India | Nexora International Exports',
    seoDescription:
      'Bulk B2B manufacturing and export of custom cotton T-shirts and pique polo shirts from India for wholesale, retail, and private label buyers.',
  },
  {
    slug: 'shirts-casual-wear',
    name: 'Shirts & Casual Wear',
    shortDescription: 'Woven Oxford, poplin, twill, and linen-blend shirts engineered with crisp export finishing.',
    description:
      'Full-package woven shirt production covering Oxford button-downs, crisp poplin work shirts, chambray, and casual resort wear. Custom collar interlinings, cuff construction, and branded button sourcing.',
    imageUrl: '/images/cat-shirts-casual.jpg',
    illustrationKey: 'shirt',
    displayOrder: 2,
    isFeatured: true,
    seoTitle: 'Woven Shirts & Casual Wear Exporter India | Nexora International Exports',
    seoDescription:
      'Custom woven Oxford, poplin, and casual shirts manufactured in India for international wholesale buyers and private-label apparel brands.',
  },
  {
    slug: 'hoodies-sweatshirts',
    name: 'Hoodies & Sweatshirts',
    shortDescription: 'Heavyweight French terry and brushed fleece pullovers, zip hoodies, and crewnecks.',
    description:
      'Structured fleece and loopback French terry outerwear manufactured for streetwear, retail collections, and institutional programs. Supports heavy GSM fabrics, custom drawcords, and multi-technique branding.',
    imageUrl: null,
    illustrationKey: 'hoodie',
    displayOrder: 3,
    isFeatured: true,
    seoTitle: 'Hoodies & Sweatshirts Manufacturer India | Nexora International Exports',
    seoDescription:
      'Export-grade custom hoodies, zip fleece, and French terry sweatshirts manufactured in India for private-label and bulk wholesale buyers.',
  },
  {
    slug: 'jackets-outerwear',
    name: 'Jackets & Outerwear',
    shortDescription: 'Twill overshirts, windbreakers, varsity jackets, and structured utility layers.',
    description:
      'Custom woven and bonded outerwear crafted for seasonal retail drops, corporate outerwear, and industrial teams. Precision seam reinforcement, custom zipper pulls, and lining options.',
    imageUrl: null,
    illustrationKey: 'jacket',
    displayOrder: 4,
    isFeatured: true,
    seoTitle: 'Jackets & Outerwear Manufacturer India | Nexora International Exports',
    seoDescription:
      'Bulk production of utility jackets, overshirts, and lightweight outerwear from India for global wholesale and private-label partners.',
  },
  {
    slug: 'trousers-bottomwear',
    name: 'Trousers & Bottomwear',
    shortDescription: 'Chinos, cargo trousers, joggers, and tailored bottoms in cotton twill and stretch blends.',
    description:
      'Precision-graded woven chinos, workwear trousers, and knit joggers built for international size blocks. Reinforced bar-tack stitching, custom waistband construction, and enzyme or garment washes.',
    imageUrl: null,
    illustrationKey: 'trousers',
    displayOrder: 5,
    isFeatured: true,
    seoTitle: 'Trousers & Bottomwear Manufacturer India | Nexora International Exports',
    seoDescription:
      'B2B garment manufacturing of chino trousers, cargo pants, and knit joggers in India for international importers and brands.',
  },
  {
    slug: 'sportswear-activewear',
    name: 'Sportswear & Activewear',
    shortDescription: 'Moisture-wicking performance tees, training tops, track sets, and teamwear.',
    description:
      'Technical polyester, nylon-spandex, and breathable micro-mesh activewear constructed with flatlock seams for athletic clubs, fitness brands, and institutional sports programs.',
    imageUrl: null,
    illustrationKey: 'activewear',
    displayOrder: 6,
    isFeatured: true,
    seoTitle: 'Sportswear & Activewear Manufacturer India | Nexora International Exports',
    seoDescription:
      'Custom moisture-wicking sportswear, athletic tops, and activewear manufactured in India for global B2B and teamwear buyers.',
  },
  {
    slug: 'school-uniforms',
    name: 'School Uniforms',
    shortDescription: 'Durable shirts, polos, blazers, skirts, and trousers built for daily institutional wear.',
    description:
      'Colorfast, abrasion-resistant school uniform programs engineered for repeat seasonal replenishment. Consistent dye lots, reinforced stress points, and full youth-to-adult size grading.',
    imageUrl: null,
    illustrationKey: 'school-uniform',
    displayOrder: 7,
    isFeatured: false,
    seoTitle: 'School Uniforms Manufacturer & Exporter India | Nexora International Exports',
    seoDescription:
      'Reliable bulk school uniform manufacturing in India for international uniform suppliers and educational institutions.',
  },
  {
    slug: 'corporate-uniforms',
    name: 'Corporate Uniforms',
    shortDescription: 'Branded formal shirts, tailored polos, and executive layers for enterprise teams.',
    description:
      'Cohesive corporate apparel programs aligning brand Pantone colors, crisp logo embroidery, and easy-care shirting fabrics across branch networks and corporate offices.',
    imageUrl: null,
    illustrationKey: 'corporate-uniform',
    displayOrder: 8,
    isFeatured: false,
    seoTitle: 'Corporate Uniforms Manufacturer India | Nexora International Exports',
    seoDescription:
      'Bulk corporate shirts, branded polos, and enterprise uniform programs manufactured and exported from India.',
  },
  {
    slug: 'hospitality-workwear',
    name: 'Hospitality & Workwear',
    shortDescription: 'Chef coats, heavy-duty aprons, service shirts, and utility work garments.',
    description:
      'Industrial-laundry-ready hospitality uniforms, kitchen jackets, front-of-house shirting, and rugged cotton-poly workwear built for hotels, restaurants, and facility teams.',
    imageUrl: null,
    illustrationKey: 'hospitality',
    displayOrder: 9,
    isFeatured: false,
    seoTitle: 'Hospitality & Workwear Manufacturer India | Nexora International Exports',
    seoDescription:
      'Custom hospitality apparel, chef coats, aprons, and durable workwear exported from India for global B2B uniform suppliers.',
  },
  {
    slug: 'custom-institutional-apparel',
    name: 'Custom Institutional Apparel',
    shortDescription: 'Made-to-tender and program apparel for universities, NGOs, events, and organizations.',
    description:
      'Custom-developed garment assortments tailored to institutional specifications, bulk sizing distributions, multi-location packaging, and export documentation.',
    imageUrl: null,
    illustrationKey: 'institutional',
    displayOrder: 10,
    isFeatured: false,
    seoTitle: 'Custom Institutional Apparel Manufacturer India | Nexora International Exports',
    seoDescription:
      'Bulk custom institutional apparel manufacturing in India for universities, organizations, and large-scale uniform distributors.',
  },
  {
    slug: 'private-label-garments',
    name: 'Private Label Garments',
    shortDescription: 'End-to-end OEM/ODM apparel production with custom woven labels, hangtags, and packaging.',
    description:
      'Complete private-label garment manufacturing from fabric sourcing and pattern grading to custom neck labels, care tags, barcode stickers, and retail-ready polybags.',
    imageUrl: '/images/private-label-tags.jpg',
    illustrationKey: 'private-label',
    displayOrder: 11,
    isFeatured: false,
    seoTitle: 'Private Label Garment Manufacturer India | Nexora International Exports',
    seoDescription:
      'Launch or scale your apparel brand with private-label garment manufacturing, custom trims, and global export from India.',
  },
  {
    slug: 'other-custom-garment-requirements',
    name: 'Other Custom Garment Requirements',
    shortDescription: 'Bespoke tech-pack development, specialty fabrics, and custom cut-and-sew programs.',
    description:
      'Have a specialized cut-and-sew silhouette, blended textile specification, or unique bulk requirement? Share your tech pack or sample reference and our India product team will build a tailored production plan.',
    imageUrl: null,
    illustrationKey: 'custom-spec',
    displayOrder: 12,
    isFeatured: false,
    seoTitle: 'Custom Cut & Sew Garment Manufacturing India | Nexora International Exports',
    seoDescription:
      'Bespoke cut-and-sew garment manufacturing in India from buyer tech packs, physical samples, and custom fabric specifications.',
  },
];

export const SEED_PRODUCTS: ProductSeed[] = [
  {
    slug: 'heavyweight-pique-polo-shirt',
    categorySlug: 't-shirts-polo-shirts',
    name: 'Heavyweight Combed Cotton Pique Polo',
    skuCode: 'NX-POL-101',
    shortDescription:
      'Structured double-pique knit polo crafted for corporate uniform programs, retail collections, and institutional wear.',
    description:
      'Engineered with combed ring-spun cotton pique for crisp collar structure, breathable comfort, and long-term wash durability. Fully customizable across GSM weight, placket depth, rib collar tipping, and private-label trims.',
    images: [{ url: '/images/about-shirts-rack.jpg', alt: 'Heavyweight Cotton Pique Polo Collection' }],
    fabricOptions: ['100% Combed Cotton Pique', '65/35 Cotton-Poly Pique (Easy Care)', 'Organic Cotton Single Jersey'],
    colors: [
      { name: 'Forest Green', hex: '#113128' },
      { name: 'Ivory Cream', hex: '#EFECE4' },
      { name: 'Slate Navy', hex: '#1E2D3D' },
      { name: 'Charcoal', hex: '#343A37' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL (Custom grading available)'],
    customizationOptions: [
      'Custom Pantone Lab-Dip Dyeing',
      'Collar & Cuff Tipping Stripes',
      '2-Button or 3-Button Placket',
      'Side Slit Herringbone Tape',
    ],
    brandingOptions: [
      'High-Density Chest Embroidery',
      'Woven Neck & Care Labels',
      'Custom Branded Buttons',
      'Hangtags & Individual Polybags',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per style & colorway (Editable in Admin)',
    manufacturingSpecs: {
      Construction: 'Cut & Sew Export Grade',
      Stitching: 'Double-needle hem, reinforced shoulder tape',
      Sampling: 'Proto & fit samples prepared on tech-pack review',
      Packaging: 'Export carton packed per buyer ratio',
    },
    isFeatured: true,
    displayOrder: 1,
  },
  {
    slug: 'export-oxford-button-down-shirt',
    categorySlug: 'shirts-casual-wear',
    name: 'Tailored Oxford Button-Down Shirt',
    skuCode: 'NX-SHT-201',
    shortDescription:
      'Classic yarn-dyed Oxford cotton woven shirt with clean French-seamed sides and customizable collar profiles.',
    description:
      'Produced in woven Oxford, twill, and crisp poplin fabrics suitable for smart-casual menswear brands, corporate dress programs, and private-label shirting lines.',
    images: [{ url: '/images/cat-shirts-casual.jpg', alt: 'Tailored Oxford Button-Down Shirt' }],
    fabricOptions: ['100% Cotton Oxford', 'Cotton Poplin', 'Cotton-Linen Blend', 'CVC Easy-Care Shirting'],
    colors: [
      { name: 'Chambray Slate', hex: '#6F8296' },
      { name: 'Crisp White', hex: '#F9F9F6' },
      { name: 'Warm Sand', hex: '#D8CFC0' },
      { name: 'Deep Forest', hex: '#1B3B31' },
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL (EU / US / UK blocks)'],
    customizationOptions: [
      'Button-Down, Spread, or Mandarin Collar',
      'Custom Pocket & Box Pleat Options',
      'Enzyme / Softener Garment Wash',
      'Contrast Inner Collar Stand',
    ],
    brandingOptions: [
      'Custom Engraved Shell/Resin Buttons',
      'Woven Main & Size Labels',
      'Cuff or Pocket Monogram Embroidery',
      'Retail Folding with Collar Stays',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per fabric & colorway (Editable in Admin)',
    manufacturingSpecs: {
      Construction: 'Single-needle tailored shirting',
      Interlining: 'Fused non-bubbling collar & cuff interlining',
      QualityCheck: 'Multi-point seam & measurement verification',
      Packaging: 'Flat-pack or hanger-ready export cartons',
    },
    isFeatured: true,
    displayOrder: 2,
  },
  {
    slug: 'heavyweight-french-terry-hoodie',
    categorySlug: 'hoodies-sweatshirts',
    name: 'Heavyweight French Terry Pullover Hoodie',
    skuCode: 'NX-HOD-301',
    shortDescription:
      'Boxy or tailored loopback French terry and brushed fleece hoodie engineered for private-label collections.',
    description:
      'Manufactured in loopback French terry and three-end brushed fleece with matching 2x2 ribbed cuffs and hem. Ideal for contemporary streetwear labels, retail basics, and university apparel.',
    images: [{ url: '/images/private-label-tags.jpg', alt: 'Private Label Heavyweight Cotton Fleece' }],
    fabricOptions: ['100% Cotton French Terry', 'Cotton-Poly Brushed Fleece', 'Organic Loopback Fleece'],
    colors: [
      { name: 'Oatmeal Stone', hex: '#DDD4C5' },
      { name: 'Deep Forest', hex: '#113128' },
      { name: 'Washed Charcoal', hex: '#383E3B' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    customizationOptions: [
      'Double-Layered Self-Fabric Hood',
      'Drop-Shoulder or Raglan Fit',
      'Custom Metal Eyelets & Aglets',
      'Kangaroo or Concealed Side Pockets',
    ],
    brandingOptions: [
      'Puff Print & Plastisol Screen Print',
      'Chenille or Satin-Stitch Embroidery',
      'Custom Woven Neck & Hem Labels',
      'Custom Matte Paper Hangtags',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per colorway (Editable in Admin)',
    manufacturingSpecs: {
      Construction: 'Flatlock or 4-thread overlock seams',
      PreShrinkage: 'Compacted / bio-washed finish option',
      Trims: 'Custom-dyed drawcords and ribbed trims',
    },
    isFeatured: true,
    displayOrder: 3,
  },
  {
    slug: 'twill-utility-work-jacket',
    categorySlug: 'jackets-outerwear',
    name: 'Structured Cotton Twill Utility Jacket',
    skuCode: 'NX-JKT-401',
    shortDescription:
      'Durable heavy twill outerwear jacket featuring reinforced pocket stitching and custom metal hardware.',
    description:
      'Built for workwear brands, seasonal casual collections, and corporate field teams. Customizable in heavy cotton twill, canvas duck, or water-repellent poly-cotton shells.',
    images: [{ url: '/images/capabilities-floor.jpg', alt: 'Outerwear Manufacturing Floor' }],
    fabricOptions: ['Heavy Cotton Twill', 'Canvas Duck Weave', 'Water-Repellent Poly-Cotton'],
    colors: [
      { name: 'Charcoal Navy', hex: '#232B32' },
      { name: 'Forest Olive', hex: '#2B4237' },
      { name: 'Khaki Stone', hex: '#B9A88F' },
    ],
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    customizationOptions: [
      'Quilted or Unlined Interior',
      'Concealed Placket or Two-Way Zipper',
      'Internal Utility Pocket Layout',
      'Garment Enzyme Wash',
    ],
    brandingOptions: [
      'Debossed Leather/Jacron Patches',
      'Custom Branded Snap Buttons & Zip Pulls',
      'Woven Care & Brand Labels',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per style (Editable in Admin)',
    manufacturingSpecs: {
      Construction: 'Triple-needle felled seams on stress areas',
      Hardware: 'Nickel-free brass or YKK-grade zippers',
    },
    isFeatured: false,
    displayOrder: 4,
  },
  {
    slug: 'tailored-stretch-chino-trousers',
    categorySlug: 'trousers-bottomwear',
    name: 'Tailored Stretch Cotton Chino Trousers',
    skuCode: 'NX-TRS-501',
    shortDescription:
      'Clean-front cotton elastane twill chinos designed for retail menswear and corporate uniform programs.',
    description:
      'Precision-patterned chino trousers offering comfort stretch, clean pocket bagging, and consistent waist/inseam grading across international sizing standards.',
    images: [{ url: '/images/quality-inspection.jpg', alt: 'Garment Quality Measurement on Twill Bottomwear' }],
    fabricOptions: ['98/2 Cotton-Elastane Twill', '100% Cotton Peach Twill', 'Heavy Workwear Ripstop'],
    colors: [
      { name: 'Camel Khaki', hex: '#C2A882' },
      { name: 'Slate Charcoal', hex: '#3D4441' },
      { name: 'Deep Navy', hex: '#1B2838' },
    ],
    sizes: ['28', '30', '32', '34', '36', '38', '40 (Custom inseam lengths)'],
    customizationOptions: [
      'Slim, Tapered, or Straight Fit Block',
      'Custom Printed Pocket Lining',
      'Reinforced Belt Loops & Bar-Tacks',
    ],
    brandingOptions: [
      'Custom Waistband Woven Tape',
      'Branded Horn/Resin Buttons',
      'Woven Size & Care Labels',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per color & waist run (Editable in Admin)',
    manufacturingSpecs: {
      Construction: 'Chain-stitched waistband with clean inner binding',
      Inspection: 'Full waist, rise, and inseam tolerance checks',
    },
    isFeatured: false,
    displayOrder: 5,
  },
  {
    slug: 'moisture-wicking-performance-quarter-zip',
    categorySlug: 'sportswear-activewear',
    name: 'Moisture-Wicking Athletic Quarter-Zip',
    skuCode: 'NX-ACT-601',
    shortDescription:
      'Breathable four-way stretch activewear top constructed with ergonomic flatlock seaming.',
    description:
      'Designed for sports clubs, corporate wellness programs, and activewear brands seeking lightweight, quick-dry fabrics with clean athletic ergonomics.',
    images: [{ url: '/images/hero-factory.jpg', alt: 'Activewear Sewing Production Line' }],
    fabricOptions: ['Polyester-Spandex Interlock', 'Micro-Mesh Breathable Knit', 'Recycled Poly Performance Blend'],
    colors: [
      { name: 'Matte Black', hex: '#1C1F1E' },
      { name: 'Forest Pine', hex: '#1B4337' },
      { name: 'Steel Slate', hex: '#546166' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    customizationOptions: [
      'Thumbhole Cuffs & Reflective Piping',
      'Moisture-Wicking & Anti-Odor Finishes',
      'Mesh Underarm Gusset Panels',
    ],
    brandingOptions: [
      'Heat-Transfer Reflective Logos',
      'Sublimation & Silicone Transfers',
      'Tagless Neck Heat-Seal Prints',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per style (Editable in Admin)',
    manufacturingSpecs: {
      Construction: '4-needle 6-thread flatlock chafe-free seams',
      Finish: 'Locking semi-auto zipper slider',
    },
    isFeatured: false,
    displayOrder: 6,
  },
  {
    slug: 'institutional-school-uniform-set',
    categorySlug: 'school-uniforms',
    name: 'Institutional School Uniform Shirt & Trouser Program',
    skuCode: 'NX-SCH-701',
    shortDescription:
      'Fade-resistant poly-cotton school shirts, polos, pleated skirts, and reinforced trousers for year-round supply.',
    description:
      'Engineered for international school uniform distributors requiring repeatable dye lots, reinforced knee/seam durability, and comprehensive youth-to-senior size ranges.',
    images: [{ url: '/images/about-shirts-rack.jpg', alt: 'School Uniform Shirting Program' }],
    fabricOptions: ['65/35 Poly-Cotton Easy Care', '100% Combed Cotton Pique', 'Twill Suiting Blend'],
    colors: [
      { name: 'Crisp White', hex: '#F8F8F5' },
      { name: 'Academic Navy', hex: '#1B283C' },
      { name: 'Forest Green', hex: '#14382B' },
    ],
    sizes: ['Ages 4–18 & Adult S–2XL'],
    customizationOptions: [
      'Custom School House Colors & Piping',
      'Adjustable Elastic Waistbands',
      'Stain-Release Fabric Treatments',
    ],
    brandingOptions: [
      'Crest Patch & Direct Chest Embroidery',
      'Name-Tag Inner Woven Labels',
      'Size-Sorted School Bundle Packing',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per uniform tender (Editable in Admin)',
    manufacturingSpecs: {
      Durability: 'High-tensile stitching at pockets and cuffs',
      Replenishment: 'Dye-lot archiving for repeat orders',
    },
    isFeatured: false,
    displayOrder: 7,
  },
  {
    slug: 'corporate-enterprise-uniform-shirt',
    categorySlug: 'corporate-uniforms',
    name: 'Corporate Branded Uniform Shirt & Polo',
    skuCode: 'NX-CRP-801',
    shortDescription:
      'Wrinkle-resistant corporate shirting and collar-matched polos customized with brand colors and embroidery.',
    description:
      'Supports enterprise uniform suppliers and corporate buyers needing unified staff appearance across office, retail, and customer-facing teams.',
    images: [{ url: '/images/cat-shirts-casual.jpg', alt: 'Corporate Uniform Shirt' }],
    fabricOptions: ['CVC Wrinkle-Resistant Poplin', 'Combed Cotton Pique', 'Oxford Blend'],
    colors: [
      { name: 'Executive Slate', hex: '#5D6B75' },
      { name: 'Deep Forest', hex: '#113128' },
      { name: 'Classic White', hex: '#FAFAFA' },
    ],
    sizes: ['Men’s & Women’s Tailored Fit XS–4XL'],
    customizationOptions: [
      'Men’s and Women’s Coordinated Cuts',
      'Custom Brand Color Collar Trim',
      'Pen Slot & Flap Pocket Configurations',
    ],
    brandingOptions: [
      'Precision Multi-Head Logo Embroidery',
      'Custom Neck & Care Labeling',
      'Employee-Kit Individual Packaging',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per program (Editable in Admin)',
    manufacturingSpecs: {
      Construction: 'Consistent collar stand & cuff alignment',
      Care: 'Easy-iron and colorfastness tested',
    },
    isFeatured: false,
    displayOrder: 8,
  },
  {
    slug: 'hospitality-chef-jacket-apron-set',
    categorySlug: 'hospitality-workwear',
    name: 'Hospitality Chef Coat & Heavy Canvas Apron',
    skuCode: 'NX-HSP-901',
    shortDescription:
      'Double-breasted hospitality jackets and heavy twill aprons built for commercial wash cycles.',
    description:
      'Manufactured for hotels, restaurant groups, and hospitality uniform suppliers demanding breathable back panels, knot or snap closures, and rugged heavy-canvas aprons.',
    images: [{ url: '/images/quality-inspection.jpg', alt: 'Heavyweight Hospitality Workwear Inspection' }],
    fabricOptions: ['Heavy Cotton Twill', '65/35 Poly-Cotton Workwear Blend', 'Waxed/Heavy Duck Canvas'],
    colors: [
      { name: 'Charcoal Black', hex: '#242726' },
      { name: 'Natural Canvas', hex: '#DDD6C7' },
      { name: 'Forest Apron Green', hex: '#183C30' },
    ],
    sizes: ['XS–4XL & Adjustable One-Size Aprons'],
    customizationOptions: [
      'Breathable Mesh Back Gussets',
      'Thermometer Sleeve Pockets',
      'Cross-Back Leather/Webbing Apron Straps',
    ],
    brandingOptions: [
      'Chain-Stitch or Flat Embroidery',
      'Metal Grommets & Branded Snaps',
      'Custom Care Labels for Commercial Wash',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per item (Editable in Admin)',
    manufacturingSpecs: {
      Construction: 'Bar-tacked pocket corners and double seams',
      Washability: 'Pre-shrunk and industrial-wash suitable',
    },
    isFeatured: false,
    displayOrder: 9,
  },
  {
    slug: 'institutional-team-fleece-polo-kit',
    categorySlug: 'custom-institutional-apparel',
    name: 'Custom Institutional Apparel Program',
    skuCode: 'NX-INS-1001',
    shortDescription:
      'Coordinated institutional polos, fleece layers, and outerwear manufactured to organizational specifications.',
    description:
      'End-to-end production for universities, nonprofits, healthcare networks, and event organizations requiring standardized color matching and multi-garment kit packing.',
    images: [{ url: '/images/capabilities-floor.jpg', alt: 'Institutional Apparel Production' }],
    fabricOptions: ['Combed Cotton Jersey/Pique', 'Brushed Fleece', 'Poly-Cotton Twill'],
    colors: [
      { name: 'Institutional Forest', hex: '#113128' },
      { name: 'Stone Grey', hex: '#C7C1B5' },
      { name: 'Navy', hex: '#1C2B3D' },
    ],
    sizes: ['Full Youth & Adult Grading'],
    customizationOptions: [
      'Multi-SKU Kit Assembly',
      'Pantone-Matched Custom Dyeing',
      'Departmental Color Coding',
    ],
    brandingOptions: [
      'Embroidered Institutional Seals',
      'Screen Printed Back/Sleeve Graphics',
      'Custom Hangtags & Carton Labels',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per institutional order (Editable in Admin)',
    manufacturingSpecs: {
      Documentation: 'Export packing lists sorted by size/unit',
      Consistency: 'Pre-production sample sign-off before bulk cut',
    },
    isFeatured: false,
    displayOrder: 10,
  },
  {
    slug: 'full-package-private-label-collection',
    categorySlug: 'private-label-garments',
    name: 'Full-Package Private Label Apparel Line',
    skuCode: 'NX-PVT-1101',
    shortDescription:
      'Turnkey OEM/ODM private-label manufacturing from fabric sourcing and pattern making to retail packaging.',
    description:
      'Designed for emerging and established international apparel labels seeking a dedicated product team in India to translate moodboards or tech packs into export-ready collections.',
    images: [{ url: '/images/private-label-tags.jpg', alt: 'Private Label Woven Neck Tag and Hangtag' }],
    fabricOptions: ['Organic & Combed Cottons', 'French Terry & Fleece', 'Linen & Woven Blends', 'Technical Performance Knits'],
    colors: [
      { name: 'Custom Pantone Lab Dips', hex: '#2E6B56' },
      { name: 'Natural Undyed Ecru', hex: '#EFECE4' },
      { name: 'Custom Garment Dye', hex: '#3F4A45' },
    ],
    sizes: ['Custom Brand Fit Blocks (XS–4XL)'],
    customizationOptions: [
      'Custom Pattern Development & Grading',
      'Bespoke Wash & Handfeel Finishes',
      'Multi-Style Capsule Collection Development',
    ],
    brandingOptions: [
      'Custom Woven Damask Neck Labels',
      'Satin/Cotton Care & Origin Labels',
      'Die-Cut Swing Tags, Barcode Stickers & Branded Polybags',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Configurable per capsule style (Editable in Admin)',
    manufacturingSpecs: {
      Workflow: 'Tech-pack review → Proto sample → Fit sample → Bulk production',
      ExportReady: 'Barcode-labeled retail packs & master export cartons',
    },
    isFeatured: true,
    displayOrder: 11,
  },
  {
    slug: 'bespoke-tech-pack-cut-sew',
    categorySlug: 'other-custom-garment-requirements',
    name: 'Bespoke Tech-Pack Cut & Sew Manufacturing',
    skuCode: 'NX-CUS-1201',
    shortDescription:
      'Custom garment development from buyer tech packs, physical reference samples, or fabric specifications.',
    description:
      'When your procurement requirement falls outside standard silhouettes, our product development desk handles pattern engineering, trim sourcing, sample iteration, and bulk export manufacturing.',
    images: [{ url: '/images/quality-inspection.jpg', alt: 'Custom Spec Measurement and Pattern Verification' }],
    fabricOptions: ['Buyer-Specified Knit or Woven Textiles', 'Specialty GSM & Yarn Counts'],
    colors: [{ name: 'Custom Dyed / Yarn-Dyed to Specification', hex: '#113128' }],
    sizes: ['Custom Spec Sheet Grading'],
    customizationOptions: [
      'Reverse-Engineering from Physical Reference Garment',
      'Custom Trim & Hardware Sourcing',
      'Tailored Packaging & Palletization Specs',
    ],
    brandingOptions: [
      'Full Buyer-Branded Labels, Tags & Trims',
      'Neutral Export Packing (when requested)',
    ],
    moq: null,
    moqUnit: 'pieces',
    moqNote: 'Determined after tech-pack & fabric assessment (Editable in Admin)',
    manufacturingSpecs: {
      InputFormats: 'Tech packs (PDF/AI), measurement charts, or physical samples',
      Accountability: 'Direct India production supervision & milestone updates',
    },
    isFeatured: false,
    displayOrder: 12,
  },
];

export const SEED_CMS_SECTIONS: Record<
  string,
  { title: string; subtitle?: string; content: Record<string, unknown> }
> = {
  hero_slides: {
    title: 'Your Product Team in India.',
    subtitle: 'From Product Development to Global Delivery.',
    content: {
      slides: [
        {
          eyebrow: 'GARMENT MANUFACTURING & EXPORTS FROM INDIA',
          headline: 'Your Product Team in India.',
          subheadline: 'From Product Development to Global Delivery.',
          description:
            'Partner with Nexora International Exports for customized garment manufacturing, private-label production, and reliable international exports.',
          imageUrl: '/images/hero-factory.jpg',
          primaryCtaLabel: 'Explore Our Capabilities',
          primaryCtaHref: '/capabilities',
          secondaryCtaLabel: 'Request a Quote',
          secondaryCtaHref: '/request-quote',
        },
        {
          eyebrow: 'PRIVATE LABEL & CUSTOM APPAREL MANUFACTURING',
          headline: 'Built Around Your Brand Specifications.',
          subheadline: 'Pattern Development, Trims, Quality Control & Export.',
          description:
            'Dedicated cut-and-sew production in India for international wholesalers, retail labels, uniform suppliers, and institutional buyers.',
          imageUrl: '/images/capabilities-floor.jpg',
          primaryCtaLabel: 'Private Label Solutions',
          primaryCtaHref: '/private-label',
          secondaryCtaLabel: 'Request a Quote',
          secondaryCtaHref: '/request-quote',
        },
        {
          eyebrow: 'CONSISTENT QUALITY & BULK FULFILMENT',
          headline: 'Direct Manufacturing Accountability.',
          subheadline: 'Transparent Sampling to Container Dispatch.',
          description:
            'Structured inspection checkpoints, fabric verification, and export documentation handled by one cohesive team in India.',
          imageUrl: '/images/about-shirts-rack.jpg',
          primaryCtaLabel: 'Quality Assurance',
          primaryCtaHref: '/quality-assurance',
          secondaryCtaLabel: 'Request a Quote',
          secondaryCtaHref: '/request-quote',
        },
      ],
    },
  },
  about_intro: {
    title: 'Manufacturing Partnerships Built Around Your Vision.',
    subtitle:
      'We are an India-based ready-made garment manufacturer and export partner, delivering consistent quality, customization flexibility, and dependable communication to global B2B buyers.',
    content: {
      imageUrl: '/images/about-shirts-rack.jpg',
      ctaLabel: 'Know More About Us',
      ctaHref: '/about',
      highlights: [
        'Product Development',
        'Custom Manufacturing',
        'Private Label Solutions',
        'Quality Assurance',
        'Global Exports',
      ],
    },
  },
  capabilities_section: {
    title: 'Beyond Manufacturing. A Complete Product Partnership.',
    subtitle: 'From concept and fabric selection to final export packing — we manage every production stage with precision.',
    content: {
      imageUrl: '/images/capabilities-floor.jpg',
      ctaLabel: 'Our Capabilities',
      ctaHref: '/capabilities',
      checkpoints: [
        'Product Development',
        'Customization & Pattern Grading',
        'Garment Manufacturing',
        'Multi-Stage Quality Control',
        'Export & Bulk Fulfilment',
      ],
    },
  },
  private_label_card: {
    title: 'Your Brand. Our Manufacturing.',
    subtitle: 'Bring your apparel concepts to life with tailored private-label manufacturing, custom trims, and retail-ready packaging.',
    content: {
      label: 'Custom & Private Label',
      imageUrl: '/images/private-label-tags.jpg',
      ctaLabel: 'Explore Custom Manufacturing',
      ctaHref: '/private-label',
    },
  },
  qa_card: {
    title: 'Quality at Every Stage.',
    subtitle: 'Structured fabric, stitching, measurement, and finishing inspections ensure specification accuracy across every bulk shipment.',
    content: {
      label: 'Quality Assurance',
      imageUrl: '/images/quality-inspection.jpg',
      ctaLabel: 'Our Quality Process',
      ctaHref: '/quality-assurance',
    },
  },
  process_steps: {
    title: 'A Simple, Transparent Process.',
    subtitle: 'From initial inquiry and sampling to final international dispatch, we keep your procurement team informed at every milestone.',
    content: {
      steps: [
        {
          step: '1',
          title: 'Share Your Requirements',
          description: 'Send styles, fabric specs, target quantities, or tech packs.',
        },
        {
          step: '2',
          title: 'Product Development',
          description: 'Fabric sourcing, pattern grading, and sample sign-off.',
        },
        {
          step: '3',
          title: 'Production & Quality Check',
          description: 'Supervised cutting, stitching, finishing, and inline QC.',
        },
        {
          step: '4',
          title: 'Packaging & Shipping',
          description: 'Custom labeling, barcode polybags, and export documentation.',
        },
        {
          step: '5',
          title: 'On-Time Delivery',
          description: 'Coordinated sea or air freight from India to your port.',
        },
      ],
    },
  },
  industries: {
    title: 'Trusted by Diverse Industries Worldwide.',
    subtitle: 'From emerging fashion labels to institutional uniform distributors, we serve international B2B apparel buyers.',
    content: {
      items: [
        { name: 'Retail & Fashion Brands', icon: 'shirt' },
        { name: 'Uniform Suppliers', icon: 'shield' },
        { name: 'Educational Institutions', icon: 'graduation' },
        { name: 'Hospitality Businesses', icon: 'building' },
        { name: 'Corporate Buyers', icon: 'briefcase' },
      ],
    },
  },
  export_capabilities: {
    title: 'International Export Capabilities',
    subtitle: 'Your direct garment manufacturing and export partner from India to global wholesale markets.',
    content: {
      ctaLabel: 'Explore Export & Logistics',
      ctaHref: '/export-logistics',
      regions: ['North America', 'United Kingdom & Europe', 'Middle East', 'Australia & New Zealand', 'Asia-Pacific'],
    },
  },
  why_nexora: {
    title: 'Why Global Buyers Partner With Nexora',
    subtitle: 'Direct factory-floor accountability in India—built for long-term B2B supply partnerships rather than transactional sourcing.',
    content: {
      pillars: [
        {
          title: 'Direct Manufacturing Partner',
          description:
            'Work directly with your India production and product development desk—eliminating opaque middlemen and trading markups.',
        },
        {
          title: 'Tailored B2B Flexibility',
          description:
            'Configurable style specifications, custom fabric weights, Pantone lab-dips, and private-label branding built around your order scope.',
        },
        {
          title: 'Specification-Led Quality',
          description:
            'Clear pre-production sample approval, inline seam inspections, and final measurement audits prior to carton sealing.',
        },
        {
          title: 'Export-Ready Operations',
          description:
            'Structured commercial invoices, packing lists, HS code classification, and freight coordination for smooth customs clearance.',
        },
      ],
      note: 'All capacity figures, lead times, MOQs, and certifications are confirmed transparently per order specification.',
    },
  },
  cta_banner: {
    title: "Let's Build Your Next Collection.",
    subtitle: 'Share your garment specifications, estimated quantities, or custom requirements. Our India product team will respond with a tailored quotation.',
    content: {
      ctaLabel: 'Start Your Inquiry',
      ctaHref: '/request-quote',
      imageUrl: '/images/hero-factory.jpg',
    },
  },
  privacy_policy: {
    title: 'Privacy Policy',
    subtitle: 'How Nexora International Exports handles B2B inquiry and business contact information.',
    content: {
      paragraphs: [
        'Nexora International Exports collects business contact details, company information, product inquiry specifications, and uploaded reference files solely to prepare quotations, communicate regarding B2B garment manufacturing requests, and coordinate export partnerships.',
        'We do not sell, rent, or distribute buyer contact information or proprietary tech packs to unrelated third parties. Reference files uploaded through our Request a Quote system are restricted to authorized Nexora personnel evaluating your inquiry.',
        'Website analytics tools, where enabled, are used strictly to understand B2B traffic patterns and improve technical performance. You may request access to, correction of, or deletion of your inquiry records at any time by contacting our business email listed on this website.',
      ],
    },
  },
  terms_conditions: {
    title: 'Terms & Conditions',
    subtitle: 'Standard B2B website usage and quotation terms for Nexora International Exports.',
    content: {
      paragraphs: [
        'All product specifications, fabric options, minimum order quantities (MOQ), customization capabilities, and lead times presented on this website are indicative B2B manufacturing capabilities and remain subject to formal written confirmation in a proforma invoice or manufacturing agreement.',
        'Submitting an inquiry or Request a Quote form does not create a binding purchase contract. Production schedules, pricing, Incoterms, payment terms, and quality tolerances are finalized in writing following sample approval and order confirmation.',
        'Buyers warrant that all trademarks, logos, artwork, and garment designs submitted for private-label or custom manufacturing are owned by or licensed to the buyer.',
      ],
    },
  },
};
