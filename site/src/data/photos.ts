// Photography (from my freelance photography days).
// Files live in public/photos as <slug>.jpg (1800px), <slug>-sm.jpg (800px) and <slug>-sq.jpg (640px square).
export interface Photo { slug: string; alt: string; title?: string; w: number; h: number }

const P = (slug: string, alt: string, w: number, h: number, title?: string): Photo => ({ slug, alt, w, h, title });

// Order = gallery order.
export const PHOTOS: Photo[] = [
  P('memorable-ride', 'Three friends squeezed onto one bicycle on an old street', 800, 540, 'Memorable ride'),
  P('pra-5', 'Snow-dusted peaks rising above a sea of clouds', 533, 800),
  P('v-2', 'A man stands on a zebra crossing, his shadow stretched across the stripes', 523, 800),
  P('people-and-culture', 'An old man with a carrying pole stands in a misty market', 800, 533, 'People and culture'),
  P('road-towards-prosperity-4', 'A cyclist rides through a misty pine forest', 533, 800, 'Road towards prosperity'),
  P('h-08', 'Pedestrians crossing a busy street between vans', 800, 560),
  P('pra-14', 'A woman in red walks a leaf-covered path through tall trees', 533, 800),
  P('h-05', 'A man in a suit walks toward a line of waiting motorbikes', 800, 560),
  P('v-4', 'An older man in a topi climbs a stairway', 523, 800),
  P('road-towards-prosperity-1', 'Two hikers on a road cut into a sheer cliff above a river', 533, 800, 'Through the rocks'),
  P('h-09', 'A porter carries a heavy load down a footbridge stairway', 800, 560),
  P('pra-8', 'A stone path under a starry sky toward moonlit mountains', 533, 800),
  P('golden-peak', 'Last light on a golden summit against a deep blue sky', 800, 533, 'Golden peak'),
  P('v-1', 'A porter with a full doko basket walks down a dusty road', 523, 800),
  P('pra-3', 'A bright yellow tree below a towering mountain', 533, 800),
  P('h-10', 'A woman holds the rail on a crowded market stairway', 800, 560),
  P('h-01', 'A man with a briefcase steps through motorbike traffic', 800, 560),
  P('road-towards-prosperity-2', 'A cyclist on a dirt road at sunset', 533, 800, 'Road towards prosperity'),
  P('pranik-koirala-1', 'Two children by a wooden wall with a basket', 800, 533),
  P('pra-6', 'Sunset clouds over layered hills', 533, 800),
  P('h-06', 'People with bundles cross a zebra crossing', 800, 560),
  P('v-5', 'A child holds an adult\u2019s hand at the top of a stairway above traffic', 523, 800),
  P('pra-11', 'A trekker with a walking stick on a ridge above the clouds', 533, 800),
  P('h-12', 'A boy looks through the railing of a crowded footbridge', 800, 560),
  P('h-03', 'A man crosses in front of a wall of motorbikes', 800, 560),
  P('pra-9', 'A sunburst over a frozen lake and snowy mountains', 533, 800),
  P('v-3', 'A man walks between two vans on a city crosswalk', 523, 800),
  P('h-07', 'A boy rides a bicycle past a flag at a busy roundabout', 800, 560),
  P('pra-1', 'A river valley below a snow-capped peak', 533, 800),
  P('v-6', 'Women in patterned shawls walk down a stairway', 523, 800),
  P('h-02', 'A man pushes through dust and traffic at an intersection', 800, 560),
  P('pra-2', 'A blue river winding through a rocky mountain valley', 533, 800),
  P('v-7', 'A woman in a red shawl leads a crowd down a footbridge', 523, 800),
  P('pra-4', 'A mountain peak breaking through golden clouds', 550, 800),
];

// The six shown in the Creative section on the home page.
export const FEATURED = ['memorable-ride', 'pranik-koirala-1', 'v-2', 'people-and-culture', 'pra-14', 'road-towards-prosperity-1'];
