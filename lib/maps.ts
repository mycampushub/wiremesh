/**
 * Shared Google Maps constants.
 *
 * The pin marks the studio's OFFICE in Baridhara DOHS (confirmed).
 * The factory — where furniture & joinery are built — sits in
 * Uttarbadda and is listed alongside the office wherever the full
 * address block is shown (footer, contact page).
 */

/** The design studio — where clients meet the team. */
export const OFFICE_ADDRESS = "House 308, Road 04, Baridhara DOHS, Dhaka 1206, Bangladesh";

/** Short form for chips and captions. */
export const OFFICE_ADDRESS_SHORT = "House 308, Road 04, Baridhara DOHS · Dhaka 1206";

/** The workshop — furniture, joinery & fit-out production. */
export const FACTORY_ADDRESS = "Munshibari, Satarkul, Uttarbadda, Dhaka 1212, Bangladesh";

/** Short form for chips and captions. */
export const FACTORY_ADDRESS_SHORT = "Munshibari, Satarkul · Uttarbadda, Dhaka 1212";

/** The pin points at the office. */
export const MAPS_QUERY = OFFICE_ADDRESS;

/** Keyless embed — works without a Google Maps API key. z=17 = street level. */
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  MAPS_QUERY
)}&z=17&output=embed`;

/** Opens the place on google.com/maps. */
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  MAPS_QUERY
)}`;

/** Opens turn-by-turn directions to the office. */
export const MAPS_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  MAPS_QUERY
)}`;
