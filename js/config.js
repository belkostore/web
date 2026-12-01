/* =====================================================================
   BELKO STORE – WEBSITE CONFIG
   Change texts, links, statuses and support hours here.
   ===================================================================== */
window.BELKO = {

  discord: "https://discord.gg/E2aB6bTyca",
  email:   "belkostore.reachus@outlook.de",

  /* Support hours in German time (Europe/Berlin).
     day: 0 = Sunday, 1 = Monday ... 6 = Saturday. Times "HH:MM". */
  timezone: "Europe/Berlin",
  supportHours: [
    { day: 1, open: "09:00", close: "21:00" },
    { day: 2, open: "09:00", close: "21:00" },
    { day: 3, open: "09:00", close: "21:00" },
    { day: 4, open: "09:00", close: "21:00" },
    { day: 5, open: "09:00", close: "22:00" },
    { day: 6, open: "09:00", close: "22:00" },
    { day: 0, open: "10:00", close: "21:00" }
  ],

  /* Status values:
     "operational" | "maintenance" | "degraded" | "outage" | "development" | "offline" */
  statusUpdated: "2026-12-01",

  game: {
    name: "Belko Store",
    place: "Main experience",
    status: "development",
    note: "The store is being built. Building, Garden Centre, ceilings, doors and the first systems are in progress.",
    /* Milestones: "done" | "progress" | "planned" */
    milestones: [
      { label: "Building, facade & roofs",       state: "done" },
      { label: "Exterior, parking & landscape",  state: "done" },
      { label: "Garden Centre glasshouse",       state: "done" },
      { label: "Ceilings, lighting & plant room",state: "progress" },
      { label: "Doors, lifts & escalators",      state: "progress" },
      { label: "User interface & team systems",  state: "progress" },
      { label: "Shelves, tills & self-checkouts",state: "planned" },
      { label: "Products & release",             state: "planned" }
    ]
  },

  systems: [
    { id: "pos",      icon: "i-till",     name: "Till Systems",          desc: "Staffed tills, card terminals, receipt printers",      status: "maintenance" },
    { id: "sco",      icon: "i-scan",     name: "Self-Checkouts",        desc: "Touchscreens, scanners, bagging areas",              status: "maintenance" },
    { id: "pc",       icon: "i-monitor",  name: "Computer Systems",      desc: "Back-office PCs, store displays, servers",            status: "maintenance" },
    { id: "eas",      icon: "i-shield",   name: "Security Systems",      desc: "EAS anti-theft gates, staff barriers, alarms",        status: "maintenance" },
    { id: "cctv",     icon: "i-camera",   name: "CCTV",                  desc: "Cameras and the security monitor wall",               status: "maintenance" },
    { id: "fire",     icon: "i-fire",     name: "Fire Alarm System",     desc: "Fire alarm panel, detectors, call points, exit signs", status: "maintenance" },
    { id: "doors",    icon: "i-door",     name: "Doors & Access",        desc: "Automatic doors, lanyard scanners, gates",            status: "maintenance" },
    { id: "lifts",    icon: "i-elevator", name: "Lifts & Escalators",    desc: "Glass lifts, escalators, emergency stops",            status: "maintenance" },
    { id: "power",    icon: "i-cpu",      name: "Power & Plant Room",    desc: "Main switchboard, generator, lighting control",       status: "maintenance" }
  ],

  stores: [
    { name: "Food Hall",          icon: "i-basket",  img: "assets/img/banner-foodhall.jpg", tag: "Ground floor", status: "development",
      text: "The heart of Belko. Fresh & Veg, bakery, meat & fish counters, chilled, frozen and a hot food counter with pies and hot chicken." },
    { name: "Belko Tech",         icon: "i-gamepad", img: "assets/img/banner-tech.jpg",     tag: "Two floors",   status: "development",
      text: "Phones, TVs, audio, gaming and appliances. A dark, premium store with a gaming zone and a tech support desk." },
    { name: "Belko Home",         icon: "i-sofa",    img: "assets/img/banner-home.jpg",     tag: "First floor",  status: "development",
      text: "Furniture and home. Bedroom, living and dining settings, lighting, cushions, candles and décor in the Loft." },
    { name: "Uptown Nine",        icon: "i-hanger",  img: "assets/img/banner-uptown.jpg",   tag: "Our own brand",status: "development", link: "#uptown",
      text: "Belko's own streetwear brand. Exclusive collections for women and men – only available at Belko Store." },
    { name: "Belko Café",         icon: "i-cup",     img: "assets/img/banner-cafe.jpg",     tag: "Ground floor", status: "development",
      text: "Burgers, fries, slushies and coffee. Booths, a window bar and a terrace under a timber pergola." },
    { name: "Garden Centre",      icon: "i-leaf",    img: "assets/img/banner-garden.jpg",   tag: "Coming 2027",  status: "soon",
      text: "A glasshouse on curved timber ribs with a pond, a bridge and real plants. The indoor hall opens in 2027." },
    { name: "Customer Services",  icon: "i-headset", img: "assets/img/banner-support.jpg",  tag: "Entrance",     status: "development",
      text: "Returns, Click & Collect and help with anything in store – right next to the main entrance." }
  ]
};
