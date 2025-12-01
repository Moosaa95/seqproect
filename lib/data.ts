export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  currency: string;
  status: 'rent' | 'sale';
  type: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  livingRooms: number;
  garages?: number;
  units?: number;
  description: string;
  amenities: string[];
  images: string[];
  featured: boolean;
  agent: {
    name: string;
    phone: string;
    mobile: string;
    email: string;
    skype?: string;
  };
}

export interface TeamMember {
  name: string;
  role: string;
  phone: string;
  email: string;
  image: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const properties: Property[] = [
  {
    id: 'nomads-nest',
    title: 'Nomads Nest - Luxury Villa',
    location: '3, Nasiru Dantata Road, Dantata Estate, Kubwa',
    price: 150000,
    currency: '₦',
    status: 'rent',
    type: 'Villa',
    area: 1400,
    bedrooms: 4,
    bathrooms: 4,
    livingRooms: 3,
    units: 2,
    description: 'Escape to a serene villa in Abuja\'s heart, just 10 mins from the CBD. Luxurious 4-bed retreat with 3 living rooms, a private pool, and 24/7 electricity. Ideal for 8 guests, it offers a perfect blend of tranquility and convenience, surrounded by greenery. Direct route to the airport, groceries, and eateries within a 2-min walk. Your Abuja oasis awaits!',
    amenities: ['Mini Gym', 'Swimming Pool', 'Parking', 'Kitchen', 'Wifi', 'Dedicated Workspace', 'Free Parking', '24/7 Electricity'],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    ],
    featured: true,
    agent: {
      name: 'Anabella Geller',
      phone: '(222) 456-8932',
      mobile: '777 287 378 737',
      email: 'info@seqprojects.com',
      skype: 'Annabela.ge'
    }
  },
  {
    id: 'ali-baba-crescent',
    title: 'Luxury 1-Bedroom Apartments',
    location: 'Ali Baba Crescent, Jabi, Abuja',
    price: 80000,
    currency: '₦',
    status: 'rent',
    type: 'Apartment',
    area: 1600,
    bedrooms: 1,
    bathrooms: 1,
    livingRooms: 1,
    units: 4,
    description: 'Four units of luxurious 1-bedroom apartments. Contemporary urban sanctuary or a sophisticated living space — designed for relaxation, entertainment, and privacy. The en-suite bedroom offers privacy and comfort. Living room designed for gatherings or solitude. Amenities include a garden area, designated parking spaces, and secure access.',
    amenities: ['Swimming Pool', 'Gym', 'Fun Area', 'BBQ Space', 'Parking', 'Garden', 'Security'],
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    ],
    featured: true,
    agent: {
      name: 'Tijjani Musa',
      phone: '(222) 456-8932',
      mobile: '777 287 378 737',
      email: 'info@seqprojects.com',
    }
  },
  {
    id: 'arusha-crescent',
    title: 'Executive 2-Bedroom Apartment',
    location: '7 Arusha Crescent, Wuse Zone 1, Abuja',
    price: 120000,
    currency: '₦',
    status: 'rent',
    type: 'Apartment',
    area: 1400,
    bedrooms: 2,
    bathrooms: 4,
    livingRooms: 1,
    garages: 1,
    description: 'Executive 2-bedroom apartment in the prestigious Wuse Zone 1. Modern design with spacious living areas, premium finishes, and state-of-the-art amenities. Perfect for professionals and families seeking luxury and convenience in the heart of Abuja.',
    amenities: ['Parking', 'Security', 'Power Backup', 'Water Supply', 'Serviced', 'Garage'],
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      'https://images.unsplash.com/photo-1574643156929-51fa098b0394?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    ],
    featured: true,
    agent: {
      name: 'Tijjani Musa',
      phone: '(222) 456-8932',
      mobile: '777 287 378 737',
      email: 'info@seqprojects.com',
    }
  },
  {
    id: 'retreat-villa',
    title: 'Nomads Nest Retreat',
    location: 'Kubwa, Abuja',
    price: 180000,
    currency: '₦',
    status: 'rent',
    type: 'Entire Home',
    area: 2000,
    bedrooms: 5,
    bathrooms: 5,
    livingRooms: 2,
    description: 'Entire luxury home in Nigeria perfect for retreats, family gatherings, or corporate getaways. Spacious compound with premium amenities and serene environment.',
    amenities: ['Pool', 'Gym', 'Garden', 'BBQ Area', 'Parking', 'Wifi', 'Kitchen', 'Security'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80',
    ],
    featured: false,
    agent: {
      name: 'Anabella Geller',
      phone: '(222) 456-8932',
      mobile: '777 287 378 737',
      email: 'info@seqprojects.com',
    }
  }
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Aminu Ibrahim',
    role: 'Managing Director',
    phone: '+234 803 456 7890',
    email: 'info@seqprojects.com',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
  },
  {
    name: 'Fatima Mohammed',
    role: 'Head of Property Management',
    phone: '+234 803 456 7891',
    email: 'info@seqprojects.com',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80'
  },
  {
    name: 'Chidi Okafor',
    role: 'Construction Manager',
    phone: '+234 803 456 7892',
    email: 'info@seqprojects.com',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80'
  }
];

export const services: Service[] = [
  {
    title: 'Real Estate',
    description: 'Comprehensive real estate services for buying, selling, and leasing residential and commercial properties.',
    icon: 'Building2',
    features: [
      'Property buying and selling',
      'Residential leasing',
      'Commercial property management',
      'Market analysis and valuation',
      'Legal documentation support'
    ]
  },
  {
    title: 'Property Management',
    description: 'Professional property management services including tenant screening, maintenance, and asset upkeep.',
    icon: 'Key',
    features: [
      'Tenant screening and placement',
      'Rent collection and accounting',
      'Property maintenance and repairs',
      'Regular property inspections',
      'Asset performance optimization'
    ]
  },
  {
    title: 'Project Consultancy',
    description: 'Expert guidance during planning, development, and execution phases of real-estate projects.',
    icon: 'ClipboardList',
    features: [
      'Project planning and design',
      'Feasibility studies',
      'Development management',
      'Budget planning and control',
      'Risk assessment and mitigation'
    ]
  },
  {
    title: 'Construction',
    description: 'Quality construction services for renovations, remodeling, and new builds with exceptional craftsmanship.',
    icon: 'HardHat',
    features: [
      'New construction projects',
      'Renovations and remodeling',
      'Commercial and residential builds',
      'Quality assurance',
      'Timely project delivery'
    ]
  },
  {
    title: 'Airbnb & Short-Let Services',
    description: 'Complete management of short-term rental properties for hassle-free hosting.',
    icon: 'Home',
    features: [
      'Guest booking management',
      'Property cleaning and maintenance',
      'Guest communication',
      'Pricing optimization',
      'Review management'
    ]
  }
];

export const testimonials = [
  {
    name: 'Albert & Erika Johnson',
    role: 'Property Investors',
    content: 'Sequoia Projects made our property investment journey seamless. Their professionalism and attention to detail are unmatched. We highly recommend their services!',
    image: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&q=80',
    rating: 5
  },
  {
    name: 'Pablo & Emma Martinez',
    role: 'First-Time Home Buyers',
    content: 'From our first viewing to moving in, the team at Sequoia Projects provided exceptional support. They truly understand what clients need and deliver beyond expectations.',
    image: 'https://images.unsplash.com/photo-1606122017369-d782bbb78f32?w=400&q=80',
    rating: 5
  }
];
