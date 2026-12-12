export type ServiceAspect = {
  title: string;
  body: string;
  /** optional image illustrating this aspect */
  img?: string;
};

export type ServiceInclude = {
  label: string;
  desc: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type Service = {
  slug: string;
  /** full display name, e.g. "Residential Interior Design" */
  name: string;
  /** short label for cards, e.g. "Residential" */
  short: string;
  /** card / row summary (1–2 sentences) */
  summary: string;
  /** hero title: plain part + italic accent part */
  heroPre: string;
  heroAccent: string;
  heroImg: string;
  heroMeta: string;
  /** hero intro paragraph */
  intro: string;
  /** overview paragraphs (2–3, end-to-end) */
  overview: string[];
  aspects: ServiceAspect[];
  includes: ServiceInclude[];
  faqs: ServiceFaq[];
  metaTitle: string;
  metaDescription: string;
};

export const SERVICES: Service[] = [
  {
    slug: "residential-interior-design",
    name: "Residential Interior Design",
    short: "Residential",
    summary:
      "Complete home interiors for apartments, duplexes and houses across Dhaka — every room designed, built and lit under one roof.",
    heroPre: "Residential",
    heroAccent: "Interior Design",
    // retired site-hero plate fronts the residential band; the arch room
    // below (aspects[0]) and the home hero stay distinct images
    heroImg: "/images/hero.jpg",
    heroMeta: "Houses & Apartments · Dhaka, Bangladesh",
    intro:
      "End-to-end interior design for houses and apartments — from the first site visit to the final lamp switch — for living rooms, bedrooms, kitchens, dining, bathrooms and wardrobes, delivered turnkey by our own fit-out teams.",
    overview: [
      "A home is a sequence of rooms that must hold together — the living room that receives guests, the kitchen that feeds the family, the bedroom that ends every day. Our residential interior design practice treats each of these rooms as its own brief, then composes them into one plan: one palette, one lighting logic, one set of drawings, one team executing from demolition to handover.",
      "We design and build for apartments, duplexes, penthouses and standalone houses in and around Dhaka. Layout planning, false ceilings and gypsum detail, joinery and bespoke furniture, modular kitchens, wardrobes, flooring, wall finishes and layered lighting — every scope sits inside a single commission, so nothing is left to chance between trades.",
      "The result is the quiet luxury our clients come for: fluted oak and book-matched stone, coves and track heads rather than glare, glass-fronted wardrobes lit from within — interiors with understated confidence, delivered turnkey.",
    ],
    aspects: [
      {
        title: "Living Room & Lounge Design",
        body: "The room that receives both guests and quiet evenings. We compose the full picture — sofa and lounge seating, media and library walls in fluted oak or slatted joinery, marble-top tables, rugs, drapery, plants and a layered lighting scheme of coves, track heads and accent fixtures so the room glows rather than glares.",
        img: "/images/living-arch.jpg",
      },
      {
        title: "Dining Room Design",
        body: "From pendant-lit formal dining to open dining bays beside the kitchen — stone or glass tables, upholstered seating, glass display cabinetry for your best china, sideboards and a lighting composition that makes every dinner feel considered.",
        img: "/images/dining-glass.jpg",
      },
      {
        title: "Modular Kitchen Design & Build",
        body: "Kitchens engineered for real cooking: stone-topped islands, fluted or lacquered cabinetry, tall units with internal organizers, built-in appliances, chimney and hob integration, under-cabinet task light and breakfast counters — laid out for cooking flow, not just photographs.",
        img: "/images/kitchen-blue.jpg",
      },
      {
        title: "Master Bedroom Design",
        body: "A calm, linen-dressed room planned around rest — bed wall panelling or upholstery, blackout and sheer drapery, warm cove lighting, bedside tables and lamps, dresser and TV joinery where wanted, and air-conditioning and electrical points placed before the first wall is touched.",
      },
      {
        title: "Bedrooms for Children & Guests",
        body: "Study desks and growing storage for children's rooms; flexible, easy-keeping rooms for guests — each with its own joinery, colours and lighting scheme, worked into the same plan and palette as the master suite.",
      },
      {
        title: "Bathroom & Vanity Design",
        body: "Marble or stone vanity tops, arched mirrors, backlit mirrors, glass partitions, rainfall showers, concealed cisterns, tile and sanitary selection, towel warmers and humidity-proof lighting — bathrooms planned with the same care as any living room.",
        img: "/images/vanity-corner.jpg",
      },
      {
        title: "Wardrobes & Walk-in Closets",
        body: "Glass-fronted, LED-lit walk-ins with dedicated walls for shirts, dresses, folded linen, shoes and bags — plus full-height bedroom wardrobes with internal drawers, pull-down rails and mirrors, all manufactured by our own cabinetry teams.",
        img: "/images/walk-in-closet.jpg",
      },
      {
        title: "Home Office & Study",
        body: "A room of one's own for work — desk and ergonomic seating, bookshelves and display cabinetry, task and ambient lighting, acoustic consideration and the data and power points a real workday needs.",
        img: "/images/home-office.jpg",
      },
      {
        title: "Foyer, Entry & Passages",
        body: "First impressions and transitions: entrance console and mirror, shoe storage, key drops, and passages with arched openings, strip lighting and artwork walls that carry the home's palette from room to room.",
      },
      {
        title: "False Ceiling & Lighting Design",
        body: "Concealed cove strips, gypsum detail, spot and track heads, pendants and bedside lamps — a layered scheme planned on drawing from day one, with dimmers and circuits so each room has morning, evening and guest moods.",
      },
      {
        title: "Flooring, Walls & Finishes",
        body: "Marble and tile selection, wooden and engineered flooring, fluted panelling, backlit niches, paint and wallpaper, skirting and detail — one finishes schedule for the whole home, procured and executed by the studio.",
      },
      {
        title: "Utility, Balcony & Storage",
        body: "The working rooms behind the calm — utility slabs and storage, laundry planning, servant and store rooms, balcony decking and greenery — so the beautiful rooms stay beautiful in daily use.",
      },
    ],
    includes: [
      { label: "Site measurement & survey", desc: "Every room measured to the millimetre before a single line is drawn." },
      { label: "Space planning & layout", desc: "Furniture plans, circulation and zoning worked and reworked until the home flows." },
      { label: "3D visualization", desc: "Photo-real renders of each room — you walk the home on screen before work begins." },
      { label: "Working drawings & BOQ", desc: "Ceiling, joinery, electrical and lighting drawings with a transparent bill of quantities." },
      { label: "False ceiling & gypsum works", desc: "Coves, detail and cornices built by our own fit-out teams." },
      { label: "Joinery & bespoke furniture", desc: "Wardrobes, kitchens, library walls and dining wagons made to the drawing." },
      { label: "Flooring, tiles & wall finishes", desc: "Marble, tile, wood and paint — procured and laid under one scope." },
      { label: "Lighting supply & installation", desc: "Fixtures, circuits and dimmers planned from the first drawing, not the last minute." },
      { label: "Cleaning & handover", desc: "The keys pass only when every room already feels like home." },
    ],
    faqs: [
      {
        q: "How long does a full home interior take?",
        a: "A turnkey apartment fit-out typically runs three to six months from design freeze to handover, depending on scope and approvals. Kitchens and joinery lead the critical path — we manufacture while civil works proceed, so stages overlap rather than queue.",
      },
      {
        q: "Do you handle everything end-to-end?",
        a: "Yes. Design, drawings, false ceilings, joinery, furniture, kitchens, wardrobes, flooring, wall finishes and lighting all sit inside one commission, executed by our own teams and trusted trades. You speak to one studio, not seven contractors.",
      },
      {
        q: "What does a residential interior cost?",
        a: "It depends on the finishes chosen — marble, lacquer and bespoke joinery each carry different budgets. After the first site visit we share a detailed, room-by-room estimate with the drawings, so you can see exactly where every taka goes before committing.",
      },
      {
        q: "Can you work on a home we already live in?",
        a: "Yes — we can phase a commission room by room, sealing work zones and working to agreed schedules. Many residence projects begin with the kitchen or master suite and continue through the rest of the home.",
      },
    ],
    metaTitle: "Residential Interior Design in Dhaka — Living Room, Kitchen, Bedroom",
    metaDescription:
      "End-to-end residential interior design in Dhaka — living rooms, bedrooms, modular kitchens, dining, bathrooms, wardrobes and lighting, designed and built turnkey by Wiremesh Design Studio.",
  },
  {
    slug: "corporate-office-interior-design",
    name: "Corporate Office Interior Design",
    short: "Corporate Office",
    summary:
      "Offices that carry a brand — reception to boardroom, workstations to pantry — planned for flow, acoustics and long working days.",
    heroPre: "Corporate Office",
    heroAccent: "Interior Design",
    heroImg: "/images/home-office.jpg",
    heroMeta: "Offices & HQs · Dhaka, Bangladesh",
    intro:
      "Corporate office interior design in Dhaka — from reception and waiting areas through workstations, executive cabins, meeting rooms and boardrooms to pantries and breakout zones, engineered for flow, acoustics and the brand.",
    overview: [
      "An office is an instrument. It has to receive clients with confidence, concentrate a working floor without noise, give leadership rooms their stature, and give everyone a place to breathe at four in the afternoon. Our corporate office practice plans all of it — reception to server room — as one drawing set, then our own fit-out teams execute it after hours and on schedule.",
      "We deliver office interiors across Dhaka for companies, headquarters, clinics and growing teams: space planning and headcount layouts, workstations and storage, executive and meeting rooms, ceilings, lighting and air-conditioning coordination, branding and signage, and full electrical, data and fire-safety scopes. One contract, one accountable studio.",
      "The materials are the ones we use at home — fluted oak, stone, smoked glass, dark steel — detailed to survive a working decade: easily cleaned finishes, serviceable joinery, and lighting that keeps people comfortable through a full shift.",
    ],
    aspects: [
      {
        title: "Reception & Waiting Area",
        body: "The first ten metres of an office carry the brand. We design the reception counter in stone or fluted joinery, the waiting lounge, feature walls with company identity, and a lighting composition that reads instantly as calm competence.",
      },
      {
        title: "Workstation Floors & Open Plan",
        body: "Headcount-driven layouts with ergonomic workstations, circulation and sight-lines planned on drawing — cable management, storage islands, acoustic treatment and lighting circuits zoned so every desk is a good desk.",
      },
      {
        title: "Executive & CEO Cabins",
        body: "Leadership rooms with proper stature: stone or timber desks, lounge seating for private conversations, display shelving, drapery and a controlled, warmer lighting scene — private, but never cut off from the floor.",
        img: "/images/home-office.jpg",
      },
      {
        title: "Meeting & Conference Rooms",
        body: "Meeting rooms sized to real headcounts with acoustic wall treatment, video-conference-ready lighting and cabling, glass fronts that keep the floor's openness, and joinery for credenzas and presentation walls.",
      },
      {
        title: "Boardroom Design",
        body: "The room where the company makes its biggest decisions — stone or veneer board tables with integrated power and AV, acoustic ceilings and wall panelling, controlled daylight and blackout for presentations.",
      },
      {
        title: "Pantry, Café & Breakout Zones",
        body: "Kitchens and cafés that people actually use — counters, storage, seating nooks and café lighting — plus breakout zones with soft seating where ideas get worked out away from desks.",
      },
      {
        title: "Washrooms & Utility",
        body: "Staff and guest washrooms with stone tops, full-height tiling, concealed services and durable fixtures — plus cleaner's stores, utility rooms and print zones kept deliberately invisible.",
      },
      {
        title: "Acoustics & Privacy",
        body: "Acoustic ceilings, wall treatment, partitions and door schedules planned so that open floors stay usable and private rooms stay private — measured against how the company actually works.",
      },
      {
        title: "Ceiling, Lighting & Air-Conditioning",
        body: "Suspended ceilings with service access, layered lighting — cove, panel and task — coordinated with ducting and split/VRF layouts, so the grid above the ceiling is resolved before it is built.",
      },
      {
        title: "Branding, Signage & Graphics",
        body: "Reception feature walls, way-finding signage, frosted and printed glass, wall graphics and brand colours carried through joinery and finishes — the identity built into the architecture rather than stuck on it.",
      },
      {
        title: "Electrical, Data & Fire Safety",
        body: "Power and data to every desk and room, server and UPS rooms with proper cooling, and fire-detection and safety scopes coordinated with building rules and the landlord's systems.",
      },
      {
        title: "Storage, Records & Server Rooms",
        body: "Records storage, stationery and archive rooms, secure server rooms with dedicated cooling and access — the back-of-house that keeps the front-of-house clean.",
      },
    ],
    includes: [
      { label: "Headcount & space planning", desc: "Layouts that fit the team today and the team after the next round of hiring." },
      { label: "3D visualization", desc: "The office rendered before a single existing partition comes down." },
      { label: "Working drawings & BOQ", desc: "Ceiling, joinery, electrical and lighting drawings with transparent quantities." },
      { label: "Workstations & furniture", desc: "Workstation clusters, storage and lounge furniture specified and procured." },
      { label: "Joinery & counters", desc: "Reception counters, cabinets and meeting-room credenzas built by our own teams." },
      { label: "Ceilings, lighting & AC coordination", desc: "The grid above the ceiling resolved on drawing, not on site." },
      { label: "Branding & signage", desc: "Identity carried through glass, walls and joinery." },
      { label: "After-hours execution", desc: "Work sequenced and phased so the business keeps running." },
      { label: "Snagging & handover", desc: "Every fitting tested and the office handed over ready for Monday." },
    ],
    faqs: [
      {
        q: "Can you fit out our office while we keep working?",
        a: "Yes. Most office fit-outs are phased — noisy and dusty stages are sequenced after hours or over weekends, floors are sealed zone by zone, and services are cut over outside business hours so the team keeps working.",
      },
      {
        q: "How long does an office fit-out take?",
        a: "A floor of a few thousand square feet typically runs two to four months from approved drawings to handover, with joinery manufacturing overlapping civil works. We share a stage-by-stage programme with the drawings before you commit.",
      },
      {
        q: "Do you handle the electrical and data works?",
        a: "Yes — power, data, lighting circuits, air-conditioning coordination and fire-safety scopes all sit inside the commission, drawn and executed by our own teams and trusted trades.",
      },
      {
        q: "We're renting the floor — what happens to the fit-out?",
        a: "We design around the landlord's rules and the lease term: modular joinery that can be re-laid in a future floor, services that comply with building systems, and finishes that protect your deposit.",
      },
    ],
    metaTitle: "Corporate Office Interior Design in Dhaka — Reception to Boardroom",
    metaDescription:
      "Corporate office interior design in Dhaka — reception areas, workstations, executive cabins, meeting rooms, boardrooms, pantries and branding, planned and built turnkey by Wiremesh Design Studio.",
  },
  {
    slug: "showroom-interior-design",
    name: "Showroom Interior Design",
    short: "Showroom",
    summary:
      "Retail and showroom interiors that sell — storefronts, display systems, lighting for merchandise and customer flow designed to the brand.",
    heroPre: "Showroom",
    heroAccent: "Interior Design",
    heroImg: "/images/screen-kitchen.jpg",
    heroMeta: "Retail & Showrooms · Dhaka, Bangladesh",
    intro:
      "Showroom interior design for retail brands in Dhaka — storefronts and façades, display shelving and focal zones, counters, trial rooms and the lighting that makes merchandise worth a second look.",
    overview: [
      "A showroom has one job that matters: conversion. Every square foot either sells or serves the sale. Our showroom practice plans the entire customer journey — the glance from the street, the first ten feet inside, the path past displays, the counter where the decision is made — and then designs the setting that carries it: façade, interiors, display systems and light.",
      "We design and build showrooms for furniture, fashion, electronics, lifestyle and speciality retail across Dhaka: storefront and façade treatment, entrance and window display, modular shelving and display walls, hero and focal zones, counters and cash desks, trial and consultation rooms, branding and signage. All executed turnkey by our own fit-out teams, so the store opens on the date it was promised.",
      "The craft is the same as our residential work — fluted joinery, stone, smoked glass, precise lighting — but every finish is chosen to survive retail hours: cleanable, serviceable, and quick to re-dress as the season and the stock change.",
    ],
    aspects: [
      {
        title: "Storefront & Façade Design",
        body: "The shop's face on the street — signage, framed glazing, lighting that keeps the store bright after dark, and materials chosen to look sharp for years with the minimum of maintenance.",
        img: "/images/screen-kitchen.jpg",
      },
      {
        title: "Entrance & the First Ten Feet",
        body: "The zone every customer decides in — threshold, window and interior displays, the first product story and a clear line of sight into the store, so the glance from the street becomes a step inside.",
      },
      {
        title: "Display Shelves & Wall Systems",
        body: "Modular shelving, display walls and cabinetry built by our own joinery teams — re-configurable as the collection changes, with integrated light and clean cable paths so every shelf photographs well.",
        img: "/images/dining-library.jpg",
      },
      {
        title: "Hero & Focal Displays",
        body: "The one product or story that stops customers mid-path — raised plinths, backlit niches and framed vignettes that give the best merchandise the museum treatment.",
      },
      {
        title: "Counters, Cash Desks & Consultation",
        body: "Point of sale designed as part of the interior — stone or timber counters with concealed wiring, storage and packing space — plus consultation corners where the considered purchase gets a considered conversation.",
      },
      {
        title: "Retail Lighting Design",
        body: "The difference between stocked and sold: track heads aimed at merchandise, cove and accent light for architecture, display-integrated light inside shelving, and a circuit plan that lets staff re-aim as displays change — all glare-controlled and comfortable to shop under.",
      },
      {
        title: "Customer Flow & Zoning",
        body: "The path is the plan — entrance, discovery, comparison, decision and till laid out on the drawing, with width, pause points and fitting rooms placed so customers move naturally rather than getting lost.",
      },
      {
        title: "Trial Rooms & Fitting Areas",
        body: "Fitting rooms and trial zones with proper mirrors, flattering light at honest colour, seating for companions, hooks, and the privacy that makes the decision comfortable.",
      },
      {
        title: "Branding & Signage",
        body: "The brand carried in three dimensions — logo walls, category signage, printed and frosted glass, colour and material identity built into joinery, not applied as stickers.",
      },
      {
        title: "Storage & Back-of-Counter",
        body: "Stockroom doors, drawer walls and concealed storage placed so staff restock without breaking the floor's spell — retail is choreography, and the wings matter as much as the stage.",
      },
      {
        title: "Flooring, Durability & Maintenance",
        body: "Floors, walls and finishes chosen for retail traffic — porcelain, stone and laminates that clean fast and age slowly, so the showroom's second season looks like its first.",
      },
    ],
    includes: [
      { label: "Storefront & façade design", desc: "The shop's face — signage, glazing and night presence." },
      { label: "Display & shelving systems", desc: "Modular joinery that re-dresses with the season." },
      { label: "Retail lighting plan", desc: "Track, cove and display light aimed at the merchandise." },
      { label: "Counter & cash desk joinery", desc: "Point of sale built as part of the interior." },
      { label: "Customer-flow planning", desc: "The journey from window to till, on drawing." },
      { label: "Branding & signage", desc: "The identity built into the architecture." },
      { label: "3D visualization", desc: "The store rendered and agreed before fit-out begins." },
      { label: "Turnkey execution", desc: "One studio accountable from demolition to opening day." },
    ],
    faqs: [
      {
        q: "How long does a showroom fit-out take?",
        a: "Most showrooms open six to ten weeks after drawings are approved, with joinery manufactured while the shell is prepared. If a date matters — a launch, a season — we build the programme backwards from it.",
      },
      {
        q: "Can the displays change without re-building?",
        a: "Yes — that is the point of our display systems. Shelving and display walls are built modular with adjustable lighting tracks, so a seasonal re-merchandising is an evening's work, not another fit-out.",
      },
      {
        q: "Do you design the façade and signage as well?",
        a: "Yes — storefront, signage, glazing and night lighting are part of the commission, drawn and executed with the interior so the shop reads as one idea from street to till.",
      },
      {
        q: "We have an existing showroom — can it be refreshed?",
        a: "Refreshes are some of our favourite work: keep the bones, re-light the merchandise, re-zone the flow and re-dress the displays. A weekend-and-a-few-nights scope that pays for itself quickly.",
      },
    ],
    metaTitle: "Showroom Interior Design in Dhaka — Retail Display, Lighting & Façade",
    metaDescription:
      "Showroom and retail interior design in Dhaka — storefronts, display systems, counters, retail lighting and customer flow, designed and built turnkey by Wiremesh Design Studio.",
  },
  {
    slug: "hotel-resort-interior-design",
    name: "Hotel & Resort Interior Design",
    short: "Hotel & Resort",
    summary:
      "Hospitality interiors with a sense of place — lobbies, restaurants, guest rooms and spa zones composed into one memorable arrival.",
    heroPre: "Hotel & Resort",
    heroAccent: "Interior Design",
    heroImg: "/images/hotel-lobby.jpg",
    heroMeta: "Hospitality · Dhaka & Beyond, Bangladesh",
    intro:
      "Hotel and resort interior design in Bangladesh — lobbies and arrival experiences, restaurants and cafés, guest rooms and suites, spa and banquet zones, composed into one story guests remember.",
    overview: [
      "Hospitality is judged in the first ninety seconds and remembered for the stay. Our hotel and resort practice designs for both scales at once: the arrival — lobby, reception, the walk to the room — and the day — the guest room, the breakfast, the evening, the spa. One design language carries the property from porte-cochère to pool deck.",
      "We work with independent and boutique hotels, guest houses and resorts across Bangladesh: theme and concept development, FF&E palettes, lobby and public-area design, guest-room standards and suites, F&B outlets, spa and wellness zones, banquet and event spaces — with durability, maintenance and housekeeping flow engineered into every drawing, because a hotel must look new in its third season, not just its first week.",
      "The craft is the studio's own: layered lighting, fluted and stone surfaces, bespoke joinery for beds, desks and vanities — specified and procured as a full FF&E package and installed by teams that hand over on the opening date.",
    ],
    aspects: [
      {
        title: "Lobby & Arrival Experience",
        body: "The property's handshake — porte-cochère, entrance and lobby composed as one sequence: feature walls in stone or timber, lounge seating clusters, statement lighting and the first view that tells guests where they have arrived.",
        img: "/images/hotel-lobby.jpg",
      },
      {
        title: "Reception & Front Desk",
        body: "A desk that runs a hotel and looks like it belongs to one — stone or timber counters with back office and luggage flow behind it, statement pendants, and lighting levels that keep check-in courteous at any hour.",
      },
      {
        title: "Restaurants, Cafés & Bars",
        body: "F&B spaces zoned for breakfast rush and dinner intimacy — banquette and table layouts, bar and counter design, kitchen sight-line management, and lighting scenes that reset the room from morning to evening.",
      },
      {
        title: "Guest Rooms & Suites",
        body: "The product itself: room standards with bed-wall panelling, bespoke desks and luggage benches, blackout and sheer curtains, controlled lighting scenes, robust yet warm materials, and bathroom layouts planned for speed of housekeeping as much as for the guest.",
        img: "/images/hotel-suite.jpg",
      },
      {
        title: "Corridors & Transitions",
        body: "The rooms between rooms — corridors with acoustic doors, lighting rhythm and artwork programmes that make the walk to the room part of the stay rather than a commute.",
      },
      {
        title: "Spa, Wellness & Pool",
        body: "Treatment rooms with honest light and quiet acoustics, relaxation lounges, changing areas with proper benching and drainage, pool decks with resilient finishes and shade — the zones guests photograph.",
      },
      {
        title: "Banquet & Event Spaces",
        body: "Halls that flex from conference to wedding — column-free planning, stage and dance-floor infrastructure, dimmable lighting scenes and acoustic treatment, with service and kitchen flow kept behind the scenes.",
      },
      {
        title: "Theme & Concept Development",
        body: "A sense of place, not a franchise sameness — material and colour stories drawn from the region and the building, developed into a full FF&E theme boards guests can feel.",
      },
      {
        title: "FF&E Specification & Procurement",
        body: "Furniture, fixtures and equipment specified item by item — beds, desks, seating, lighting and soft goods — sourced, quality-checked and delivered as one package against the opening date.",
      },
      {
        title: "Durability & Maintenance",
        body: "Hospitality finishes chosen for the third season — cleanable textiles, serviceable joinery, replaceable hardware and lighting, with spare-part plans agreed before handover.",
      },
      {
        title: "Back-of-House & Staff Flow",
        body: "Housekeeping rooms, linen and service corridors, staff areas and service lifts planned so the guest side stays serene — the invisible half of every good hotel.",
      },
    ],
    includes: [
      { label: "Concept & theme development", desc: "A story with a sense of place, told in materials and light." },
      { label: "Public-area design", desc: "Lobby, reception, lounge and F&B drawn as one arrival sequence." },
      { label: "Guest-room standards", desc: "Room types, joinery, lighting and bathroom layouts that survive the third season." },
      { label: "FF&E specification & procurement", desc: "Every item specified, sourced and delivered to one schedule." },
      { label: "Lighting scene design", desc: "Morning, evening and event scenes planned from the first drawing." },
      { label: "Spa, pool & banquet zones", desc: "The zones guests remember, engineered for daily operation." },
      { label: "Back-of-house planning", desc: "Service flow and housekeeping zones kept invisible." },
      { label: "Turnkey installation", desc: "One studio accountable to the opening date." },
    ],
    faqs: [
      {
        q: "Do you work with boutique hotels and smaller properties?",
        a: "Yes — boutique and independent properties are where a design language earns its keep most visibly. A thirty-room property gains as much from a coherent arrival and room standard as a large one.",
      },
      {
        q: "Can our hotel be renovated without closing?",
        a: "In most cases, yes — floors are taken out of service in sequence, with noisy works staged and dust control planned, so revenue keeps flowing while the property is transformed room by room.",
      },
      {
        q: "Do you handle FF&E procurement?",
        a: "Yes. The FF&E package — furniture, lighting, soft goods and fixtures — is specified item by item, sourced with the client, quality-checked and delivered against the opening programme as part of the commission.",
      },
      {
        q: "How is a resort different from a city hotel?",
        a: "More of the story happens outdoors. Resort work adds pool decks, outdoor lounging, landscape lighting and weather-proof material specification — the arrival sequence simply starts earlier and lasts longer.",
      },
    ],
    metaTitle: "Hotel & Resort Interior Design in Bangladesh — Lobby, Guest Rooms, FF&E",
    metaDescription:
      "Hotel and resort interior design in Bangladesh — lobbies, restaurants, guest rooms, spa and banquet spaces with FF&E procurement, designed and delivered turnkey by Wiremesh Design Studio.",
  },
  {
    slug: "restaurant-interior-design",
    name: "Restaurant Interior Design",
    short: "Restaurant",
    summary:
      "Restaurants, cafés and lounges designed around the table — façade and entrance to bar, dining hall and private rooms — composed to turn covers into loyalty.",
    heroPre: "Restaurant",
    heroAccent: "Interior Design",
    heroImg: "/images/dining-library.jpg",
    heroMeta: "Restaurants & Cafés · Dhaka, Bangladesh",
    intro:
      "Restaurant interior design in Dhaka — from façade and entrance to bar, dining hall, open kitchen and private dining — restaurants, cafés and lounges composed around the table, the plate and the evening.",
    overview: [
      "A restaurant is judged in one evening and won over one plate at a time. Our restaurant practice designs for both: the story the room tells at first step inside — the façade, the entrance, the bar, the light — and the mechanics behind it — seating that turns tables without crowding them, acoustics that keep conversation easy, and a service flow that brings each course out hot. One design language carries the place from street to restroom corridor.",
      "We design and build restaurants, cafés, lounges and bars across Dhaka: concept and theme development, façade and signage, host and waiting zones, dining-hall layouts with banquettes and booths, bar and counter design, open-kitchen and chef's-counter sight-lines, private dining rooms, restroom suites, and lighting scenes that shift the room from lunch to dinner. All executed turnkey by our own fit-out teams and joinery factory, so the kitchen opens on the date it was promised.",
      "The materials are the studio's own — fluted oak, stone, smoked glass, brass and warm pendants — but every finish is specified for service, not just for the photograph: cleanable textiles, floors that survive a thousand chairs, grease-zone walls that wipe down at midnight, and lighting circuits the manager dims at seven. Hospitality finishes chosen for the third season, not the first week.",
    ],
    aspects: [
      {
        title: "Concept & Theme Development",
        body: "Before drawings, a story — the restaurant's concept, its guests and its price point, developed into a material and colour palette, a mood and a name-feel the room carries from façade to restroom. A sense of place, not a franchise sameness.",
      },
      {
        title: "Façade, Entrance & Host Zone",
        body: "The restaurant's face on the street — signage, framed glazing and night lighting that reads at driving distance, then the entrance sequence: host desk, waiting banquette, coat drop and the first view into the hall that decides whether the walk-in stays.",
        img: "/images/dining-glass.jpg",
      },
      {
        title: "Dining Hall & Seating Layout",
        body: "The hall planned like a stage — table grids and banquettes sized so servers can move and guests can lean in, booth and group placements, sight-lines to the bar or feature wall, and a turns-per-evening math that respects both the cover count and the comfort.",
        img: "/images/screen-dining.jpg",
      },
      {
        title: "Bar & Counter Design",
        body: "The bar as the room's second stage — stone or fluted-timber counters with foot-rails and task light, back-bar display shelving lit like a gallery, high tables for the waiting drink, and the cocktail of concealed refrigeration, glassware storage and speed-well planning behind it.",
        img: "/images/dining-sideboard.jpg",
      },
      {
        title: "Open Kitchen & Chef's Counter",
        body: "When the kitchen earns a view — chef's counters and pass shelving framed like joinery, exhaust and utility integration kept invisible, ticket rails and plating zones planned with the kitchen consultant so the theatre never shows the plumbing.",
        img: "/images/dining-kitchen.jpg",
      },
      {
        title: "Private Dining & Group Rooms",
        body: "The rooms behind the hall — private dining for twelve and group tables for twenty, screened by fluted walls or smoked glass, with their own serving doors, dimmable scenes and a sound rating that keeps the celebration contained.",
        img: "/images/living-arch.jpg",
      },
      {
        title: "Lighting Scenes for Service",
        body: "Lunch bright, dinner low, closing-time hush — pendants over every table, coves washing the walls, accent light on the bar and the pass, all on dimmable circuits zoned by service. Light is the cheapest renovation a restaurant can make; we build it in from the first drawing.",
      },
      {
        title: "Furniture, Tables & Banquettes",
        body: "Chairs and stools specified for a four-hour sitting, banquettes and booths upholstered in cleanable weaves, table tops and heights chosen for the cuisine, and everything replaceable as one piece — built by our own factory or sourced to a schedule.",
      },
      {
        title: "Acoustics & Ambience",
        body: "A full room should sound full, not deafening — acoustic ceilings and wall treatment behind the finishes, fabric and timber surfaces that absorb, background music circuits zoned with the light, and quiet zones for the tables that book every week.",
      },
      {
        title: "Flooring, Walls & Cleanability",
        body: "Porcelain and stone floors laid anti-slip and re-polishable, wall finishes graded by splash zone — grease-resistant behind the pass, wipe-down at banquette backs — so the room photographs as new in its third season, not just its first week.",
      },
      {
        title: "Restroom Suites",
        body: "Guests judge the room by its restrooms — themed vanity suites with stone tops, backlit mirrors and full-height tiling, planned with the same materials story as the hall, and ventilated, serviceable and lockable for the midnight rush.",
      },
      {
        title: "Service Flow & Back-of-House",
        body: "The invisible half — waiter stations and service corridors, dish-return and laundry routes planned so plates cross the floor unseen, staff locker and prep zones, and storage that keeps the front-of-house serene at two hundred covers.",
      },
    ],
    includes: [
      { label: "Concept & theme development", desc: "A story with a sense of place, told in materials and light." },
      { label: "Seating & table plan", desc: "Layouts that balance covers per evening against comfort per guest." },
      { label: "3D visualization", desc: "The room rendered — and agreed — before a single wall is touched." },
      { label: "Working drawings & BOQ", desc: "Joinery, ceiling, electrical and lighting drawings with transparent quantities." },
      { label: "Bar & joinery manufacturing", desc: "Bars, counters, banquettes and display walls built by our own factory." },
      { label: "Lighting scene design", desc: "Lunch, dinner and closing scenes on dimmable circuits from day one." },
      { label: "Furniture specification", desc: "Chairs, stools and tables chosen for service, sourced to one schedule." },
      { label: "Acoustic & durability planning", desc: "Finishes that hold their fourth quarter — absorbed, wipeable, replaceable." },
      { label: "Turnkey fit-out & handover", desc: "One studio accountable to the opening night, keys to light switch." },
    ],
    faqs: [
      {
        q: "How long does a restaurant fit-out take?",
        a: "A full restaurant fit-out typically runs eight to twelve weeks from approved drawings to fire-the-stoves, with bar and joinery manufactured while the shell is prepared. If a date matters — an opening, a festival, a season — we build the programme backwards from it.",
      },
      {
        q: "Can you design around a live kitchen and its exhaust?",
        a: "Yes. We plan open kitchens, chef's counters and the pass together with your kitchen consultant — exhaust, gas, drainage and make-up air resolved on drawing, and the kitchen's stainless working inside a joinery and lighting story that makes it worth looking at.",
      },
      {
        q: "Do you build the bar, banquettes and furniture too?",
        a: "Yes — bars, counters, booth and banquette joinery are manufactured in our own factory to the same drawings and finishes as the hall, and loose furniture — chairs, stools, tables — is specified, sampled and procured as one package to the opening date.",
      },
      {
        q: "We're a small café, not a fine-dining room — is that too small?",
        a: "Not at all. Cafés and lounges are some of the most rewarding commissions we take — a counter, a lighting scene and one honest material story carry a forty-seat café as surely as a ballroom. Refreshes of existing rooms are equally welcome work.",
      },
    ],
    metaTitle: "Restaurant Interior Design in Dhaka — Dining Halls, Bars & Cafés",
    metaDescription:
      "Restaurant interior design in Dhaka — façades, dining halls, bars, open kitchens and private dining, with lighting scenes, seating plans and turnkey fit-out by Wiremesh Design Studio.",
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const otherServices = (slug: string) => SERVICES.filter((s) => s.slug !== slug);
