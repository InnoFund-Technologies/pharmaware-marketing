export const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#tour", label: "Product tour" },
  { href: "#flow", label: "How it works" },
  { href: "#offline", label: "Offline" },
  { href: "#control", label: "Controls" },
];

export const builtFor = [
  "Retail pharmacies",
  "Dispensaries",
  "Pharmacy chains",
  "Hospital pharmacies",
  "Clinics",
  "Front-shop counters",
];

export type FeatureIcon = "sell" | "dispense" | "stock" | "control";

export const featureGroups: {
  title: string;
  icon: FeatureIcon;
  summary: string;
  items: { title: string; text: string }[];
}[] = [
  {
    title: "Sell",
    icon: "sell",
    summary: "A till that's fast with a queue at the counter.",
    items: [
      {
        title: "Search everything",
        text: "Products, patients and prescription numbers from one box, or scan a barcode.",
      },
      {
        title: "Two currencies at once",
        text: "Prices and totals in USD and ZWG at the day's rate.",
      },
      {
        title: "Fiscalised receipts",
        text: "Every sale goes to the fiscal device, with credit notes for refunds.",
      },
    ],
  },
  {
    title: "Dispense",
    icon: "dispense",
    summary: "From prescription to label without retyping.",
    items: [
      {
        title: "New prescription",
        text: "Patient, items, dosage codes and repeats, with stock shown as you pick.",
      },
      {
        title: "Allergy and stock checks",
        text: "Warnings before anything is labelled, with a recorded pharmacist override.",
      },
      {
        title: "Check and collect",
        text: "A second pharmacist checks, then it waits at the till.",
      },
    ],
  },
  {
    title: "Stock",
    icon: "stock",
    summary: "Know what's on the shelf and what's expiring.",
    items: [
      {
        title: "Batches and expiry",
        text: "First-to-expire is picked first; expiring stock is flagged early.",
      },
      {
        title: "Orders and deliveries",
        text: "Purchase orders, goods received and supplier prices in one place.",
      },
      {
        title: "Transfers and counts",
        text: "Move stock between branches and run counts that need a second pair of eyes.",
      },
    ],
  },
  {
    title: "Stay in control",
    icon: "control",
    summary: "The owner's view, without standing at the till.",
    items: [
      {
        title: "Roles and approvals",
        text: "Discounts, refunds and overrides go to someone allowed to approve them.",
      },
      {
        title: "Blind cash-up",
        text: "Staff count the drawer before they see what the till expects.",
      },
      {
        title: "Reports",
        text: "Sales, dispensing, controlled drugs, expiry and stock movement.",
      },
    ],
  },
];

export const tourTabs = [
  {
    label: "Till",
    captionTitle: "Till",
    image: { src: "/p1-till.jpg", width: 1440, height: 900 },
    alt: "The Pharmaware till with a six-item cart and the total in USD and ZWG",
    caption:
      "Search or scan, adjust quantities on the keypad, and press F12 to take payment. Recent over-the-counter products sit one click away.",
  },
  {
    label: "New prescription",
    captionTitle: "New prescription",
    image: { src: "/p1-rx-new-items.jpg", width: 1440, height: 900 },
    alt: "New prescription window with a patient card, allergy warning and three items",
    caption:
      "Opens in its own window. Pick the patient, add items with dosage codes, and see repeats, prices and allergies before you send it.",
  },
  {
    label: "Dispensary",
    captionTitle: "Dispensary",
    image: { src: "/p5-dispensary-allergy.jpg", width: 1440, height: 900 },
    alt: "Dispensary screen showing an allergy warning on a prescription being prepared",
    caption:
      "The queue on the left, the prescription being prepared on the right, and a hard stop when an item clashes with a recorded allergy.",
  },
  {
    label: "Stock levels",
    captionTitle: "Stock as you pick",
    image: { src: "/p1-rx-new-stock.jpg", width: 1440, height: 640 },
    alt: "Five stock states for a selected medicine, from in stock to out of stock",
    caption:
      "In stock, low, not enough, or out of stock. Medicines that can't go below zero can't be added.",
  },
  {
    label: "Purchase orders",
    captionTitle: "Purchase orders",
    image: { src: "/p4-po.jpg", width: 1440, height: 900 },
    alt: "List of purchase orders with supplier, status and totals",
    caption:
      "Draft, send and receive orders against suppliers, then book the delivery straight into stock.",
  },
  {
    label: "Cash-up",
    captionTitle: "Cash-up",
    image: { src: "/p2-cashup-count-window.jpg", width: 1440, height: 900 },
    alt: "Cash-up blind count window with US dollar notes counted",
    caption:
      "A blind count, note by note and currency by currency, with live totals and a note for the manager.",
  },
  {
    label: "Notifications",
    captionTitle: "Notifications",
    image: { src: "/p1-notify-stack.jpg", width: 1440, height: 900 },
    alt: "Notification windows stacked in the corner of the till",
    caption:
      "Small windows in the corner for completed sales, low stock and approvals. They never take focus from the till.",
  },
];

export const daySteps = [
  {
    title: "Receive stock",
    text: "Book in the delivery against the order; batches and expiry dates go straight onto the shelf record.",
  },
  {
    title: "Take in the prescription",
    text: "Record it as written, with the physician, items and directions.",
  },
  {
    title: "Dispense and check",
    text: "Prepare, label, and have a second pharmacist check it.",
  },
  {
    title: "Sell",
    text: "Prescription and front-shop items in one cart, paid in any currency.",
  },
  {
    title: "Close the day",
    text: "Blind cash-up for each till, then the manager approves any difference.",
  },
];

export const offlinePoints = [
  'The status bar shows Online, Offline or "Sending 6 sales…", so nobody has to guess.',
  "Sign-in still works offline for staff who've signed in on that till before.",
  "Dispensing pauses offline, so prescriptions are never checked against stale records.",
];

export const offlineFacts = [
  { title: "USD + ZWG", text: "Totals shown in both, at the day's rate" },
  { title: "F12", text: "Take payment from anywhere on the till" },
  { title: "0 clicks", text: "Queued sales send themselves when you're back online" },
  { title: "1 app", text: "Till, dispensary, stock and reports" },
];

export const controls = [
  {
    title: "Audit trail",
    text: "Who changed a price, gave a discount or overrode a warning, and when.",
  },
  {
    title: "Controlled drugs register",
    text: "Every controlled item in and out, with running balances, ready to print.",
  },
  {
    title: "Prescription book",
    text: "The dispensing record kept as you work, searchable by patient, physician or date.",
  },
  {
    title: "Approvals with a PIN",
    text: "Refunds, big discounts and overrides need a second person, and it's recorded.",
  },
  {
    title: "Staff roles",
    text: "Cashiers, dispensers, pharmacists and managers see only what their role allows.",
  },
  {
    title: "Fiscal device",
    text: "Sales and credit notes are fiscalised, with a clear warning if the device is offline.",
  },
];

export const nextSteps = [
  "We call to understand how your pharmacy works today.",
  "We show Pharmaware with your kind of stock: the till, a prescription from start to label, and a cash-up.",
  "If it fits, we bring over your product list and patients, set up your tills and help your team get started.",
];

export const footerColumns: {
  title: string;
  items: { label: string; href?: string }[];
}[] = [
  {
    title: "Product",
    items: [
      { label: "Features", href: "#features" },
      { label: "Product tour", href: "#tour" },
      { label: "Offline working", href: "#offline" },
      { label: "Controls and records", href: "#control" },
    ],
  },
  {
    title: "Built for",
    items: [
      { label: "Retail pharmacies" },
      { label: "Dispensaries" },
      { label: "Pharmacy chains" },
      { label: "Hospital and clinic pharmacies" },
    ],
  },
  {
    title: "Get started",
    items: [
      { label: "Book a demo", href: "#demo" },
      { label: "How it works", href: "#flow" },
    ],
  },
];
