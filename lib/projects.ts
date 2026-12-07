export type GalleryItem = {
  src: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  place: string;
  year: string;
  sector: string;
  scope: string;
  client: string;
  status: string;
  img: string;
  /** portfolio grid layout classes */
  span: string;
  ratio: string;
  offset?: string;
  overview: [string, string];
  gallery: GalleryItem[];
  materials: string[];
  quote?: { text: string; name: string };
};

export const PROJECTS: Project[] = [
  {
    slug: "bashundhara-ra-residence",
    title: "Bashundhara R/A Residence",
    place: "Bashundhara R/A, Dhaka",
    year: "2026",
    sector: "Private Residence",
    scope: "Interior fit-out · Furniture · Kitchen · Dining · Lighting",
    client: "Uday Holdings Ltd.",
    status: "Finishing stage",
    img: "/images/living-sofa.jpg",
    span: "md:col-span-7",
    ratio: "aspect-[4/3]",
    overview: [
      "A complete residence commission in one of Dhaka's most considered neighbourhoods. The brief was warmth without noise — fluted oak cabinetry, stone-topped islands, glass display walls lit from within and bouclé seating, every surface drawn by the studio and executed by our own fit-out teams.",
      "The plan flows from a library-walled living room to an island kitchen and a pendant-lit dining bay; cove, strip and track lighting are layered so the rooms glow rather than glare. Furniture, joinery, kitchen and lighting were delivered under a single scope — the way we prefer to build.",
    ],
    gallery: [
      { src: "/images/living-sofa.jpg", caption: "The living room — library wall & glass partition" },
      { src: "/images/kitchen-island.jpg", caption: "The island kitchen — stone top & fluted panels" },
      { src: "/images/kitchen-modern.jpg", caption: "The work kitchen — matte cabinetry & track lights" },
      { src: "/images/dining-sideboard.jpg", caption: "The dining room — glass table & lit sideboard" },
      { src: "/images/dining-kitchen.jpg", caption: "The dining bay — pendants & display cabinetry" },
      { src: "/images/dining-library.jpg", caption: "The library wall & arched passage" },
    ],
    materials: ["Fluted oak", "Book-matched stone", "Smoked glass", "Bouclé", "Warm LED coves"],
  },
  {
    slug: "banani-dohs-residence",
    title: "Banani DOHS Residence",
    place: "Banani DOHS, Dhaka",
    year: "2026",
    sector: "Private Residence",
    scope: "Interior fit-out · Furniture · Kitchen · Dining wagon · Lighting",
    client: "Private client",
    status: "Ongoing",
    img: "/images/walk-in-closet.jpg",
    span: "md:col-span-5",
    ratio: "aspect-[4/5]",
    offset: "md:mt-24",
    overview: [
      "An ongoing full-scope residence commission in Banani DOHS. Its heart is the master suite: a glass-fronted, LED-lit walk-in wardrobe — bags, shoes and folded linen composed like a vitrine — opening off a calm, linen-dressed bedroom.",
      "Beyond the suite, a media wall of full-height joinery carries the living room, and a marble-topped vanity corner with an arched mirror gives the morning ritual its own small ceremony. Fit-out, furniture, kitchen, dining wagon and lighting all sit within a single studio scope.",
    ],
    gallery: [
      { src: "/images/living-tv-wall.jpg", caption: "The living room — joinery media wall & library" },
      { src: "/images/dressing-room.jpg", caption: "The dressing suite — LED-lit display cabinetry" },
      { src: "/images/vanity-corner.jpg", caption: "The vanity corner — marble & arch mirror" },
    ],
    materials: ["Smoked glass", "Warm LED strips", "Marble", "Natural oak"],
  },
  {
    slug: "gulshan-avenue-residence",
    title: "Gulshan Avenue Residence",
    place: "Gulshan 2, Dhaka",
    year: "2026",
    sector: "Private Residence",
    scope: "Interior fit-out · Metal screens · Kitchen · Dining · Lighting",
    client: "Private client",
    status: "Finishing stage",
    img: "/images/screen-kitchen.jpg",
    span: "md:col-span-5",
    ratio: "aspect-[4/5]",
    overview: [
      "A residence near Gulshan 2 organised around the studio's signature piece — a laser-cut steel screen, its lattice geometry casting soft shadows between the hall and the open kitchen. Behind it: a green-marble island with fluted timber panelling and glass display cabinets lit from within.",
      "The kitchen itself works in blue lacquer and veined stone; the dining hall sits beyond the screen's second frame, with glass doors to the lounge and pendant spheres over the marble. Black track heads thread every zone into one warm, composed plan.",
    ],
    gallery: [
      { src: "/images/screen-kitchen.jpg", caption: "The mesh screen — laser-cut steel between hall & kitchen" },
      { src: "/images/kitchen-blue.jpg", caption: "The kitchen — lacquered cabinetry & green stone" },
      { src: "/images/kitchen-open-plan.jpg", caption: "The open plan — kitchen, shelving divider & lounge" },
      { src: "/images/screen-dining.jpg", caption: "The dining hall — screen, marble shelf & pendants" },
      { src: "/images/dining-glass.jpg", caption: "The dining room — glass doors to the lounge" },
    ],
    materials: ["Laser-cut steel", "Green marble", "Blue lacquer", "Fluted oak", "Track lighting"],
  },
  {
    slug: "dhanmondi-residence",
    title: "Dhanmondi Residence",
    place: "Dhanmondi, Dhaka",
    year: "2026",
    sector: "Private Residence",
    scope: "Interior fit-out · Living · Media walls · Study · Lighting",
    client: "Private client",
    status: "Ongoing",
    // cover uses the media-wall shot — the arch living room now fronts the site hero
    img: "/images/living-media-wall.jpg",
    span: "md:col-span-7",
    ratio: "aspect-[4/3]",
    offset: "md:mt-24",
    overview: [
      "A family residence in Dhanmondi drawn around light rather than objects — three backlit arched niches give the living room its quiet ceremony, while slatted timber walls, a round marble table and a soft L-seat sofa keep the palette cream and calm.",
      "The media wall carries slat joinery and shelving; a built-in library wraps the screen in open timber; and a study corner with warm wood cabinetry and track heads gives the house a room of its own for work.",
    ],
    gallery: [
      { src: "/images/living-arch.jpg", caption: "The living room — three backlit arch niches" },
      { src: "/images/living-l-sofa.jpg", caption: "The lounge — L-seat sofa & slatted wall" },
      { src: "/images/living-media-wall.jpg", caption: "The media wall — slat joinery & shelving" },
      { src: "/images/living-shelf-tv.jpg", caption: "The library wall — open shelving around the screen" },
      { src: "/images/home-office.jpg", caption: "The study — desk, cabinetry & track lighting" },
    ],
    materials: ["Backlit arch niches", "Marble", "Slatted oak", "Track lighting"],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const nextProject = (slug: string): Project => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
