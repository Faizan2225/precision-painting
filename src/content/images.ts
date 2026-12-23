/**
 * Every image the site uses, in one place, each with its alt text.
 *
 * Client photos live in public/images/<service-slug>/ (sorted from the client's
 * Drive download). The client has no photos yet for commercial or shed painting:
 * those use stock photos (STOCK below) until the client sends some.
 */
export interface Photo {
  src: string;
  alt: string;
}

const photo = (path: string, alt: string): Photo => ({ src: `/images/${path}.jpg`, alt });

const pexels = (id: number, w: number, h: number, alt: string): Photo => ({
  src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`,
  alt,
});

export const IMAGES = {
  /** The client's own business card (supplied with the template). */
  businessCard: photo("general/business-card", ""),
  /** The client's logo, white background removed (source: public/logo.png). */
  logo: { src: "/images/general/logo.png", alt: "Precision Painting and Handyman Services logo" },

  // Whole-home and general painting
  openPlanLiving: photo(
    "painting/open-plan-living-kitchen",
    "Freshly painted open-plan living area with tray ceiling, sliding doors and kitchen island",
  ),
  paintingInProgress: photo(
    "painting/painting-in-progress-sprayer",
    "Interior repaint in progress with paint sprayer, rollers and baseboards taped off",
  ),

  // Interior
  bedroomTrayCeiling: photo(
    "interior-painting/bedroom-tray-ceiling",
    "Freshly painted bedroom with white walls, tray ceiling and clean baseboards",
  ),
  hallwayCloset: photo(
    "interior-painting/hallway-closet-doors",
    "Painted bedroom wall and white six-panel closet doors with crisp trim",
  ),
  bedroomTaped: photo(
    "interior-painting/bedroom-taped-for-painting",
    "Bedroom prepped for painting with drop cloths and baseboards taped",
  ),
  baseboardsTaped: photo(
    "interior-painting/baseboards-taped-drop-cloths",
    "Baseboards masked with blue tape and floors covered with drop cloths before painting",
  ),
  laundryRoom: photo(
    "interior-painting/laundry-room",
    "Freshly painted laundry room with white walls, door and trim",
  ),
  prepLadderSprayer: photo(
    "interior-painting/bedroom-prep-ladder-sprayer",
    "Ladder and paint sprayer set up in a room covered with drop cloths",
  ),

  // Kitchen
  kitchenIsland: photo(
    "kitchen-painting/kitchen-island-great-room",
    "Kitchen island and great room with freshly painted walls and tray ceiling",
  ),
  kitchenDining: photo(
    "kitchen-painting/kitchen-and-dining-area",
    "Kitchen with dark cabinets and freshly painted white walls opening to the next room",
  ),

  // Exterior
  stuccoExterior: photo(
    "exterior-painting/grey-stucco-home-exterior",
    "Grey stucco home exterior with white window trim in Southwest Florida",
  ),
  stuccoSide: photo(
    "exterior-painting/stucco-home-side-windows",
    "Side of a grey stucco home with white-trimmed windows",
  ),
  windowSill: photo(
    "exterior-painting/window-sill-trim",
    "Exterior window sill and frame being prepped for paint",
  ),

  // Garage floor
  garageFloor: photo(
    "garage-floor-painting/garage-floor-and-walls",
    "Garage with a grey speckled floor coating and painted block walls",
  ),
  garageBlockWalls: photo(
    "garage-floor-painting/garage-white-block-walls",
    "Garage with freshly painted white block walls and coated grey floor",
  ),
  garageDoorWall: photo(
    "garage-floor-painting/garage-door-wall",
    "Two-car garage with painted white walls and a coated grey floor",
  ),
  garageInterior: photo(
    "garage-floor-painting/garage-interior-white-walls",
    "Garage interior with clean white block walls and grey floor",
  ),

  // Railings
  poolDeckRailings: photo(
    "railing-painting/pool-deck-railings-waterfront",
    "White aluminum railings around a waterfront pool deck",
  ),
  lanaiRailings: photo(
    "railing-painting/railings-lanai-waterfront-wide",
    "White aluminum railings along a waterfront lanai overlooking the river",
  ),
  railingCorner: photo(
    "railing-painting/railing-corner-detail",
    "Close-up of a white aluminum railing corner on a pool deck",
  ),
  railingPoolSide: photo(
    "railing-painting/railing-pool-side",
    "White aluminum railing beside a pool and tiled pool deck",
  ),
  railingMasked: photo(
    "railing-painting/railing-masked-for-painting",
    "Pool-deck railing masked off with paper and drop cloths for painting",
  ),

  // STOCK: template photos for services the client has no photos of yet.
  stockCommercial: pexels(7534234, 800, 600, "Commercial office interior with freshly painted walls"),
  stockShed: pexels(11643226, 1200, 900, "Red painted wooden shed with white trim and a yellow door"),
} as const satisfies Record<string, Photo>;
