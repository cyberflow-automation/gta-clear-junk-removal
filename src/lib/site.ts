export const SITE = {
  name: "GTA CLEAR JUNK REMOVAL",
  short: "GTA Clear",
  url: "https://gta-clear-junk-removal.vercel.app",
  google:
    "https://www.google.com/search?cs=1&output=search&kgmid=/g/11zxrly2w6&q=GTA+CLEAR+JUNK+REMOVAL&shem=dlvs1,epsd1,esd2e,ltae,rimspwouoe,sdpie&shndl=30&kgs=60c46430f2ae0ad5",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=GTA+CLEAR+JUNK+REMOVAL,+92+Lakeshore+Rd+E,+Mississauga,+ON+L5G+4S2",
  address: "92 Lakeshore Rd E, Mississauga, ON L5G 4S2, Canada",
  phoneDisplay: "+1 437-778-0105",
  phoneShort: "(437) 778-0105",
  tel: "tel:+14377780105",
  smsNumber: "+14377780105",
  hours: "6:30 AM to 10:30 PM",
  hoursMono: "06:30–22:30",
  rating: "5.0",
  reviews: 17,
  areas: ["Mississauga", "Port Credit", "Toronto", "Etobicoke", "Brampton", "Oakville", "Vaughan", "Markham"],
};

export type ServiceCat = "furniture" | "estate" | "reno" | "commercial" | "sameday";

export const SERVICES: {
  id: string; cat: ServiceCat; title: string; blurb: string; img: string; takes: string[]; extra: string; load: number;
}[] = [
  { id: "residential", cat: "furniture", title: "Residential junk and furniture removal", blurb: "Sofas, mattresses, appliances, and basement, garage and attic cleanouts.", img: "photo-1698917414969-feade59e3343",
    takes: ["Sofas, sectionals and recliners", "Mattresses and box springs", "Fridges, stoves, washers and dryers", "Basement, garage and attic clutter"], extra: "We lift from any floor, load the truck and sweep up after.", load: 1 },
  { id: "estate", cat: "estate", title: "Estate, hoarding and full-property cleanouts", blurb: "Compassionate, discreet full-home and moving cleanouts.", img: "photo-1630699376059-b781970715b1",
    takes: ["Whole-home contents", "Hoarding situations, handled discreetly", "Move-out and move-in cleanouts", "Sorting for donation and recycling"], extra: "We work at your pace and keep it private.", load: 4 },
  { id: "reno", cat: "reno", title: "Renovation, construction and yard debris", blurb: "Drywall, lumber, flooring, brush and deck tear-downs.", img: "photo-1625585598750-3535fe40efb3",
    takes: ["Drywall, lumber and trim", "Flooring, tile and carpet", "Brush, branches and yard waste", "Old decks and sheds, torn down"], extra: "Bagged or loose, we load it all.", load: 2 },
  { id: "commercial", cat: "commercial", title: "Commercial, office and retail cleanouts", blurb: "E-waste, desks, shelving, warehouse and property-manager turnarounds.", img: "photo-1694715669993-ea0022b470f7",
    takes: ["Desks, chairs and cubicles", "E-waste, monitors and printers", "Retail shelving and fixtures", "Warehouse and unit turnarounds"], extra: "Early and late slots so your business keeps running.", load: 3 },
  { id: "sameday", cat: "sameday", title: "Same-day and extended-hours hauling", blurb: "Dispatch from 6:30 AM to 10:30 PM, 7 days a week. Sweep-up included.", img: "photo-1792326163854-48c1cebd3f9a",
    takes: ["Same-day pickups when the schedule allows", "Early morning and evening slots", "Sweep-up included", "Donation and recycling sorting"], extra: "Text a photo and we'll tell you what fits today.", load: 1 },
];

export const TABS: { id: "all" | ServiceCat; label: string }[] = [
  { id: "all", label: "All services" },
  { id: "furniture", label: "Furniture and appliances" },
  { id: "estate", label: "Full property and estate" },
  { id: "reno", label: "Renovation and yard debris" },
  { id: "commercial", label: "Commercial cleanouts" },
];

// Ballpark ranges in CAD. These are typical GTA market ranges, not quotes. Confirm with the owner.
export const LOADS = [
  { id: "min", label: "Single item / minimum", short: "MIN", fill: 0.1, range: [99, 149], eg: "One couch, a mattress or an appliance." },
  { id: "q", label: "1/4 truck", short: "1/4", fill: 0.25, range: [199, 299], eg: "A small room or a few bulky items." },
  { id: "h", label: "1/2 truck", short: "1/2", fill: 0.5, range: [349, 449], eg: "A one-bedroom's worth, or a cluttered garage corner." },
  { id: "tq", label: "3/4 truck", short: "3/4", fill: 0.75, range: [479, 579], eg: "A packed basement or a big reno clean-up." },
  { id: "f", label: "Full 16-yard truck", short: "FULL", fill: 1, range: [599, 749], eg: "A whole garage, estate or office cleanout." },
] as const;

export const MATERIALS = [
  "Household furniture and appliances",
  "Basement or garage cleanout",
  "Renovation or construction debris",
  "Yard waste",
  "Commercial e-waste",
];

// Real same-room before and after photos go here. The section stays hidden until there is at least one pair.
export const BEFORE_AFTER: { label: string; before: string; after: string }[] = [];

export const img = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;
