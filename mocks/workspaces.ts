import type { Workspace } from '@/types/workspace';

export const workspaces: Workspace[] = [
  // --- Taipei ---
  {
    id: 'wks-tpe-001',
    title: 'Kafnu Taipei',
    city: 'taipei',
    type: 'coworking',
    price: 'NT$600 / day',
    amenities: ['High-speed Wi-Fi', 'Private Pods', 'Lounge', 'Meeting Rooms', 'Coffee Bar'],
    description:
      'Kafnu is a premium co-working and lifestyle space in Taipei with beautifully designed social areas, private booths, and excellent high-speed internet. Ideal for deep-focus work.',
    image: 'https://picsum.photos/seed/wks-tpe-001/400/300',
    isSaved: false,
    isSponsored: true,
  },
  {
    id: 'wks-tpe-002',
    title: 'The Hive Taipei',
    city: 'taipei',
    type: 'coworking',
    price: 'NT$450 / day',
    amenities: ['Wi-Fi', 'Hot Desks', 'Events Space', 'Printing', 'Kitchen'],
    description:
      'A community-focused co-working space popular with startups and freelancers. Regular events and networking nights make it easy to grow your Taipei network.',
    image: 'https://picsum.photos/seed/wks-tpe-002/400/300',
    isSaved: false,
    isSponsored: false,
  },
  {
    id: 'wks-tpe-003',
    title: 'Fika Fika Café',
    city: 'taipei',
    type: 'cafe',
    price: 'Order min NT$180',
    amenities: ['Wi-Fi', 'Power Outlets', 'Specialty Coffee', 'Quiet Setting'],
    description:
      'Award-winning specialty coffee café in Zhongshan. Comfortable seats, good natural light, and fast Wi-Fi make it a favorite freelancer café in Taipei.',
    image: 'https://picsum.photos/seed/wks-tpe-003/400/300',
    isSaved: false,
    isSponsored: false,
  },
  {
    id: 'wks-tpe-004',
    title: 'Be A Design Space',
    city: 'taipei',
    type: 'coworking',
    price: 'NT$350 / day',
    amenities: ['Wi-Fi', 'Design Library', 'Maker Tools', 'Lockers', 'Coffee & Tea'],
    description:
      'A creative co-working space for designers, artists, and makers. Houses a curated design library and maker tools. Great community for creative nomads.',
    image: 'https://picsum.photos/seed/wks-tpe-004/400/300',
    isSaved: false,
    isSponsored: false,
  },

  // --- Bali ---
  {
    id: 'wks-bli-001',
    title: 'Dojo Bali',
    city: 'bali',
    type: 'coworking',
    price: 'IDR 175,000 / day',
    amenities: ['Fiber Wi-Fi', 'Hot Desks', 'Dedicated Desks', 'Café', 'Pool Access', 'Events'],
    description:
      'The original nomad co-working space in Bali. Dojo Canggu offers multiple zones for different work styles, pool access, and one of the best digital nomad communities on the island.',
    image: 'https://picsum.photos/seed/wks-bli-001/400/300',
    isSaved: false,
    isSponsored: true,
  },
  {
    id: 'wks-bli-002',
    title: 'Outpost Ubud',
    city: 'bali',
    type: 'coworking',
    price: 'IDR 150,000 / day',
    amenities: ['Fast Wi-Fi', 'Jungle Views', 'Meeting Rooms', 'Kitchen', 'Yoga Terrace'],
    description:
      'Escape the beach crowds and work amidst Ubud\'s rice fields. Outpost offers an incredibly productive environment with strong internet and stunning jungle surroundings.',
    image: 'https://picsum.photos/seed/wks-bli-002/400/300',
    isSaved: false,
    isSponsored: false,
  },
  {
    id: 'wks-bli-003',
    title: 'Shelterhouse Café',
    city: 'bali',
    type: 'cafe',
    price: 'Order min IDR 50,000',
    amenities: ['Wi-Fi', 'Power Outlets', 'Smoothie Bowls', 'Open Air'],
    description:
      'Trendy open-air café in Canggu popular with nomads. Order an açaí bowl, sip specialty coffee, and enjoy the tropical breeze. Good Wi-Fi and plenty of sockets.',
    image: 'https://picsum.photos/seed/wks-bli-003/400/300',
    isSaved: false,
    isSponsored: false,
  },
  {
    id: 'wks-bli-004',
    title: 'Tribal Bali',
    city: 'bali',
    type: 'coworking',
    price: 'IDR 200,000 / day',
    amenities: ['Gigabit Wi-Fi', 'Standing Desks', 'Podcast Room', 'Gym Access', 'Rooftop'],
    description:
      'Bali\'s newest premium co-working hub in Seminyak with gigabit internet, standing desks, rooftop terrace, and optional gym access. Built for the serious remote worker.',
    image: 'https://picsum.photos/seed/wks-bli-004/400/300',
    isSaved: false,
    isSponsored: false,
  },

  // --- Lisbon ---
  {
    id: 'wks-lis-001',
    title: 'Second Home Lisbon',
    city: 'lisbon',
    type: 'coworking',
    price: '€25 / day',
    amenities: ['1,000+ Plants', 'Fast Wi-Fi', 'Events', 'Phone Booths', 'Café', 'Terrace'],
    description:
      'One of Lisbon\'s most photographed spaces — Second Home is a jungle of 1,000 plants and a vibrant members community. The week pass is great value for passing nomads.',
    image: 'https://picsum.photos/seed/wks-lis-001/400/300',
    isSaved: false,
    isSponsored: true,
  },
  {
    id: 'wks-lis-002',
    title: 'Heden Lisbon',
    city: 'lisbon',
    type: 'coworking',
    price: '€18 / day',
    amenities: ['Wi-Fi', 'Hot Desks', 'Private Offices', 'Networking Events', 'Coffee'],
    description:
      'Affordable and central co-working in Chiado. Heden attracts a mix of startups, freelancers, and remote workers. Flexible day and week passes with no commitment.',
    image: 'https://picsum.photos/seed/wks-lis-002/400/300',
    isSaved: false,
    isSponsored: false,
  },
  {
    id: 'wks-lis-003',
    title: 'Copenhagen Coffee Lab',
    city: 'lisbon',
    type: 'cafe',
    price: 'Order min €3',
    amenities: ['Wi-Fi', 'Great Espresso', 'Bright Space', 'Power Points'],
    description:
      'Scandinavian-style specialty coffee shop in Príncipe Real. Minimalist, quiet, with excellent single-origin espresso — and Wi-Fi strong enough for video calls.',
    image: 'https://picsum.photos/seed/wks-lis-003/400/300',
    isSaved: false,
    isSponsored: false,
  },
  {
    id: 'wks-lis-004',
    title: 'Biblioteca de Lisboa — Palácio Galveias',
    city: 'lisbon',
    type: 'coworking',
    price: 'Free',
    amenities: ['Free Wi-Fi', 'Reading Rooms', 'Silent Zones', 'Historic Building'],
    description:
      'Work for free in one of Lisbon\'s most beautiful public libraries inside a 19th-century palace. Bring your headphones, respect the quiet, and enjoy stunning architecture.',
    image: 'https://picsum.photos/seed/wks-lis-004/400/300',
    isSaved: false,
    isSponsored: false,
  },
];
