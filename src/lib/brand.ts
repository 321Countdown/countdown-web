export const BRAND = {
  name: "Count Down",
  tagline: "Great Products Deserve More Eyes",
  location: "Augusta Mall, Georgia",
  email: "eric@54321countdown.com",
  phone: "(771) 233-2377",
  phoneHref: "tel:+17712332377",
  facebook: "https://www.facebook.com/Countdown321go/",
  instagram: "https://www.instagram.com/countdown321go/",
  tiktok: "https://www.tiktok.com/@countdown321go_",
} as const;

/** Official Count Down logo (PNG). */
export const LOGO_URL =
  "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/c6m3whg8xvcjvtlsipdyy.png";

const R2 = "https://r2-pub.rork.com/projects/xzg148slsw31h5ac4171s/assets";

/** AI-generated bakery photography (appetizing product imagery). */
export const PRODUCT_IMAGES = {
  cookies: `${R2}/5f0f0baa-c951-4c34-9ec7-699b4ab968d0.png`,
  cakes: `${R2}/ce02a9f7-27f0-4b0c-b51a-46ba34bc2b44.png`,
  brownies: `${R2}/23fcf70f-112d-446b-b344-5b30fb951f04.png`,
  cupcakes: `${R2}/b6fdca0b-522c-4619-b604-37facc5cbe47.png`,
  pastries: `${R2}/00cc9487-95ef-4a04-80d9-63f8b0bd206a.png`,
  specialty: `${R2}/abffd9e8-b0c0-41e7-b066-fe33ff5e8c98.png`,
  heroCounter: "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/ki3gvs4fo17vim628nmh6.png",
} as const;

/** Greeter recruitment image (supplied by founder). */
export const GREETER_IMAGE =
  "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/uov5ixu9mgwepn8a5x8nm.png";

/** Vendor page image (supplied by founder). */
export const VENDOR_IMAGE =
  "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/vdjig8qls2ti82uaoo9p7.png";

/** County the mascot (supplied by founder). */
export const COUNTY_IMAGE =
  "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/ftnd7zym4uhuxumg1ytty.png";

/** Transparent contact page image (supplied by founder). */
export const CONTACT_IMAGE =
  "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/bb7o0992ejngoqu94ivn7.png";

/** Original brand material supplied by the founder (used in the Picture Packet). */
export const PACKET_IMAGES = {
  posterMascot:
    "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/e4logcppzvuqxagxdusm8.png",
  grandOpening:
    "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/2xfmrnxyh466x47ub5n71.jpeg",
  contactFlyer:
    "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/etw1pizcm453lus0r5fvq.jpeg",
  storeFlyer:
    "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/gg7a5ldshiw5a4oe4638q.jpeg",
  coverPhotos:
    "https://pub-e001eb4506b145aa938b5d3badbff6a5.r2.dev/attachments/2ehamzhk2p5dfd8af2ko1.jpeg",
} as const;

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Vendors", to: "/vendors" },
  { label: "Donate", to: "/donations" },
  { label: "Greeters", to: "/greeters" },
  { label: "Contact", to: "/contact" },
] as const;
