// Import generated images
import lehImg from "@/components/assests/images/tour-leh-ladakh.png";
import goaImg from "@/components/assests/images/tour-goa.png";
import jaipurImg from "@/components/assests/images/tour-jaipur.png";
import kyotoImg from "@/components/assests/images/tour-kyoto.png";
import santoriniImg from "@/components/assests/images/tour-santorini.png";

export const tours = [
  { 
    id: 1, 
    title: "Majestic Leh Ladakh", 
    location: "Ladakh, India", 
    category: "India",
    price: "₹45,000", 
    duration: "7 Days", 
    image: lehImg,
    description: "Experience the rugged beauty of the Himalayas. This high-altitude adventure takes you through the stunning Nubra Valley, the mystical Pangong Lake, and ancient monasteries perched on cliff edges.",
    highlights: ["Nubra Valley Camel Safari", "Pangong Lake Camping", "Hemis Monastery Visit", "Khardung La Pass Crossing"]
  },
  { 
    id: 2, 
    title: "Sun-Kissed Goa", 
    location: "Goa, India", 
    category: "India",
    price: "₹25,000", 
    duration: "5 Days", 
    image: goaImg,
    description: "Relax on the golden sands of Goa. Enjoy premium beach resorts, vibrant nightlife, and a unique blend of Portuguese and Indian culture. Perfect for both relaxation and adventure.",
    highlights: ["Private Yacht Sunset Cruise", "Old Goa Heritage Walk", "Dudhsagar Falls Trek", "Exclusive Beach Club Access"]
  },
  { 
    id: 3, 
    title: "Royal Jaipur Palace", 
    location: "Jaipur, India", 
    category: "India",
    price: "₹30,000", 
    duration: "4 Days", 
    image: jaipurImg,
    description: "Step back in time to the era of Maharajas. Explore the Pink City's grand palaces, historic forts, and bustling bazaars while staying in a luxury heritage property.",
    highlights: ["Amer Fort Elephant Ride", "City Palace Tour", "Private Hawa Mahal Viewing", "Royal Rajasthani Dining Experience"]
  },
  { 
    id: 4, 
    title: "Kyoto Zen Temple", 
    location: "Kyoto, Japan", 
    category: "Global",
    price: "₹1,50,000", 
    duration: "6 Days", 
    image: kyotoImg,
    description: "Immerse yourself in the tranquility of ancient Japan. Visit spiritual Zen gardens, witness traditional tea ceremonies, and explore the historic Gion district under the cherry blossoms.",
    highlights: ["Arashiyama Bamboo Grove Walk", "Traditional Kaiseki Dinner", "Fushimi Inari-taisha Shrine", "Private Meditation with a Monk"]
  },
  { 
    id: 5, 
    title: "Santorini Sunset", 
    location: "Santorini, Greece", 
    category: "Global",
    price: "₹2,10,000", 
    duration: "5 Days", 
    image: santoriniImg,
    description: "Indulge in the world's most beautiful sunset. Stay in a luxury cave villa overlooking the Aegean Sea, and enjoy the pristine white architecture and volcanic beaches of Santorini.",
    highlights: ["Private Sunset Catamaran Cruise", "Oia Village Photography Tour", "Volcanic Wine Tasting", "Luxury Caldera View Dining"]
  },
  { 
    id: 6, 
    title: "Parisian Romance", 
    location: "Paris, France", 
    category: "Global",
    price: "₹1,85,000", 
    duration: "4 Days", 
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    description: "The City of Light awaits. From the iconic Eiffel Tower to the charming cafes of Montmartre, experience the ultimate in European elegance, art, and gastronomy.",
    highlights: ["Private Louvre Tour after hours", "Seine River Dinner Cruise", "Eiffel Tower Summit Access", "Macaron Workshop in Marais"]
  },
  { 
    id: 7, 
    title: "Swiss Alp Escape", 
    location: "Alps, Switzerland", 
    category: "Global",
    price: "₹2,50,000", 
    duration: "8 Days", 
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    description: "Breathe in the mountain air. This tour takes you through the heart of the Swiss Alps, featuring luxury train journeys, world-class skiing, and chocolate indulgence in Zurich.",
    highlights: ["Glacier Express Journey", "Mount Titlis Cable Car", "Lake Lucerne Cruise", "Swiss Chocolate Tasting"]
  },
  { 
    id: 8, 
    title: "New York Skyline", 
    location: "New York, USA", 
    category: "Global",
    price: "₹1,25,000", 
    duration: "3 Days", 
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80",
    description: "Navigate the bustling streets of Manhattan. Experience Broadway, Central Park, and the world-famous skyline from Top of the Rock in this high-energy urban adventure.",
    highlights: ["Empire State Building View", "Broadway Musical Show", "Statue of Liberty Ferry", "Central Park Horse Carriage"]
  },
  { 
    id: 9, 
    title: "Bali Beach Retreat", 
    location: "Bali, Indonesia", 
    category: "Global",
    price: "₹1,00,000", 
    duration: "7 Days", 
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    description: "Find your paradise in the Island of the Gods. Between lush rice terraces, mystical temples, and luxury pool villas, Bali offers a spiritual and relaxing getaway.",
    highlights: ["Ubud Sacred Monkey Forest", "Tegallalang Rice Terrace", "Jimbaran Bay Seafood Dinner", "Traditional Balinese Spa Package"]
  },
  { 
    id: 10, 
    title: "Ancient Cairo", 
    location: "Cairo, Egypt", 
    category: "Global",
    price: "₹1,15,000", 
    duration: "5 Days", 
    image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=800&q=80",
    description: "Unravel the mysteries of the Pharaohs. Visit the Great Pyramids of Giza, the Sphinx, and the Egyptian Museum in a journey through thousands of years of history.",
    highlights: ["Giza Plateau Camel Trek", "Nile River Felucca Ride", "Khan el-Khalili Bazaar Tour", "Sphinx Private Viewing"]
  },
  { 
    id: 11, 
    title: "Grand Colosseum", 
    location: "Rome, Italy", 
    category: "Global",
    price: "₹1,60,000", 
    duration: "6 Days", 
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80",
    description: "Experience the eternal city. Walk in the footsteps of Gladiators, explore the Vatican Museums, and indulge in authentic Italian gelato and pasta in the heart of Rome.",
    highlights: ["Skip-the-line Colosseum Access", "Vatican Sistine Chapel Tour", "Trastevere Food Walk", "Trevi Fountain Coin Toss"]
  },
  { 
    id: 12, 
    title: "Sydney Opera House", 
    location: "Sydney, Australia", 
    category: "Global",
    price: "₹2,35,000", 
    duration: "7 Days", 
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
    description: "Explore the vibrant harbor city down under. From the iconic Opera House to the surf culture of Bondi Beach, Sydney combines luxury living with natural beauty.",
    highlights: ["Opera House Behind-the-scenes", "Sydney Harbour Bridge Climb", "Blue Mountains Day Trip", "Bondi to Coogee Coastal Walk"]
  },
  { 
    id: 13, 
    title: "London Bridge", 
    location: "London, UK", 
    category: "Global",
    price: "₹1,75,000", 
    duration: "5 Days", 
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
    description: "A royal journey through the British capital. Experience tea at the Ritz, the changing of the guard at Buckingham Palace, and the historic Tower of London.",
    highlights: ["London Eye Private Pod", "Westminster Abbey Viewing", "Stonehenge Express Tour", "Thames River Private Cruise"]
  },
  { 
    id: 14, 
    title: "Dubai Luxury", 
    location: "Dubai, UAE", 
    category: "Global",
    price: "₹2,00,000", 
    duration: "4 Days", 
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    description: "Witness the pinnacle of modern luxury. From the heights of Burj Khalifa to high-speed desert escapades, Dubai is a playground for those who seek the extraordinary.",
    highlights: ["Burj Khalifa Sky Lounge", "Premium Desert Safari", "Dubai Fountain Show", "Luxury Yacht Cruise"]
  },
  { 
    id: 15, 
    title: "Barcelona Gaudi", 
    location: "Barcelona, Spain", 
    category: "Global",
    price: "₹1,45,000", 
    duration: "5 Days", 
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=800&q=80",
    description: "Indulge in Catalan culture and architecture. Explore Gaudi's masterpieces like Sagrada Familia and Park Guell while enjoying world-class tapas and Mediterranean vibes.",
    highlights: ["Sagrada Familia Guided Tour", "Park Guell VIP Access", "Gothic Quarter Walk", "Tapas and Wine Tour"]
  },
  { 
    id: 16, 
    title: "Prague Old Town", 
    location: "Prague, Czechia", 
    category: "Global",
    price: "₹1,10,000", 
    duration: "6 Days", 
    image: "https://images.unsplash.com/photo-1628587470558-d351fce1b697?q=80&w=1170&auto=format&fit=crop",
    description: "Wander through the City of a Hundred Spires. This fairytale city offers medieval charm, world-famous beer culture, and the majestic Prague Castle overlooking the Vltava River.",
    highlights: ["Charles Bridge Sunrise Walk", "Prague Castle Grounds", "Old Town Square Clock", "Vltava River Jazz Cruise"]
  },
  { 
    id: 17, 
    title: "Table Mountain", 
    location: "Cape Town, SA", 
    category: "Global",
    price: "₹2,20,000", 
    duration: "7 Days", 
    image: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=800&q=80",
    description: "Where mountains meet the sea. Experience the stunning natural scenery of South Africa's coast, world-class vineyards, and the historic Robben Island.",
    highlights: ["Table Mountain Cableway", "Cape of Good Hope Drive", "Stellenbosch Wine Tasting", "Boulders Beach Penguins"]
  },
  { 
    id: 18, 
    title: "Venetian Canals", 
    location: "Venice, Italy", 
    category: "Global",
    price: "₹1,95,000", 
    duration: "4 Days", 
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80",
    description: "The most romantic city on water. Glide through historic canals on a gondola, explore St. Mark's Square, and discover the colorful glass-blowing islands of Murano.",
    highlights: ["Gondola Serenade Tour", "Doges Palace Entrance", "Murano Glass Workshop", "Rialto Bridge Walk"]
  },
  { 
    id: 19, 
    title: "Amsterdam Canals", 
    location: "Amsterdam, NL", 
    category: "Global",
    price: "₹1,35,000", 
    duration: "5 Days", 
    image: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=800&q=80",
    description: "Explore the historic canals and artistic heritage of Amsterdam. From Van Gogh's masterpieces to vibrant tulip markets, the city blends history with modern freedom.",
    highlights: ["Anne Frank House Visit", "Evening Canal Cruise", "Van Gogh Museum Tour", "Vondelpark Bike Tour"]
  },
  { 
    id: 20, 
    title: "Rio Carnival", 
    location: "Rio, Brazil", 
    category: "Global",
    price: "₹1,85,000", 
    duration: "6 Days", 
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=800&q=80",
    description: "Feel the rhythm of Rio. Between the Christ the Redeemer statue and the famous Copacabana beach, this city is a celebration of life, sun, and samba.",
    highlights: ["Christ the Redeemer Heli-Tour", "Sugarloaf Mountain Cable Car", "Ipanema Beach Day", "Samba Dance Workshop"]
  },
  { 
    id: 21, 
    title: "Singapore Marina", 
    location: "Singapore", 
    category: "Global",
    price: "₹1,60,000", 
    duration: "4 Days", 
    image: "https://images.unsplash.com/photo-1727880676753-9ba90268d3ce?q=80&w=1074&auto=format&fit=crop",
    description: "A garden city of the future. Experience the stunning architecture of Marina Bay Sands, the Supertrees at Gardens by the Bay, and a melting pot of Asian cuisines.",
    highlights: ["Gardens by the Bay Cloud Forest", "Marina Bay SkyPark", "Sentosa Island Adventure", "Night Safari Experience"]
  },
  { 
    id: 22, 
    title: "Istanbul Hagia", 
    location: "Istanbul, Turkey", 
    category: "Global",
    price: "₹1,25,000", 
    duration: "6 Days", 
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80",
    description: "Where East meets West. Discover the imperial history of Istanbul, from the majestic Blue Mosque to the chaotic charm of the Grand Bazaar on the Bosphorus.",
    highlights: ["Hagia Sophia Tour", "Bosphorus Sunset Cruise", "Grand Bazaar Shopping", "Topkapi Palace Entry"]
  },
  { 
    id: 23, 
    title: "Machu Picchu", 
    location: "Cusco, Peru", 
    category: "Global",
    price: "₹2,25,000", 
    duration: "8 Days", 
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=800&q=80",
    description: "A mystical journey into the Inca Empire. Trek through the Sacred Valley and witness the dawn over the ancient ruins of Machu Picchu high in the Andes Mountains.",
    highlights: ["Sacred Valley Archeology", "Inca Trail Hiking", "Machu Picchu Guided Tour", "Cusco Heritage Walk"]
  },
  { 
    id: 24, 
    title: "Taj Mahal Agra", 
    location: "Agra, India", 
    category: "India",
    price: "₹15,000", 
    duration: "2 Days", 
    image: "https://images.unsplash.com/photo-1631781101051-121237b6c7cb?q=80&w=1170&auto=format&fit=crop",
    description: "The ultimate symbol of love. Witness the marble masterpiece at sunrise and explore the historic Agra Fort in this essential journey through India's Mughal heritage.",
    highlights: ["Sunrise Taj Mahal Visit", "Agra Fort Tour", "Mughlai Food Tasting", "Mehtab Bagh Views"]
  },
  { 
    id: 25, 
    title: "Lakeside Udaipur", 
    location: "Udaipur, India", 
    category: "India",
    price: "₹35,000", 
    duration: "4 Days", 
    image: "https://plus.unsplash.com/premium_photo-1697729844084-c03db2377161?q=80&w=1169&auto=format&fit=crop",
    description: "The Venice of the East. Relax in the luxury of Lake Pichola, visit the magnificent City Palace, and enjoy the royal hospitality of Rajasthan's most romantic city.",
    highlights: ["Lake Pichola Boat Ride", "Jag Mandir Island View", "City Palace Museum", "Vintage Car Collection"]
  },
  { 
    id: 26, 
    title: "Kerala Backwaters", 
    location: "Kerala, India", 
    category: "India",
    price: "₹40,000", 
    duration: "6 Days", 
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
    description: "God's Own Country. Drift through serene backwaters on a luxury houseboat, explore lush tea gardens in Munnar, and rejuvenate with traditional Ayurveda.",
    highlights: ["Alleppey Houseboat Stay", "Munnar Tea Plantation", "Ayurvedic Spa Treatment", "Kochi Chinese Fishing Nets"]
  },
  { 
    id: 27, 
    title: "Marine Drive Mumbai", 
    location: "Mumbai, India", 
    category: "India",
    price: "₹20,000", 
    duration: "3 Days", 
    image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=800&q=80",
    description: "Experience the Max City. From the Gateway of India to the iconic Marine Drive, Mumbai is a whirlwind of history, Bollywood, and world-class street food.",
    highlights: ["Gateway of India Visit", "Elephanta Caves Tour", "Bollywood Studio Tour", "Juhu Beach Experience"]
  },
  { 
    id: 28, 
    title: "Ganga Rishikesh", 
    location: "Rishikesh, India", 
    category: "India",
    price: "₹22,000", 
    duration: "4 Days", 
    image: "https://images.unsplash.com/photo-1712510817140-917938f92e5b?q=80&w=1074&auto=format&fit=crop",
    description: "The Yoga Capital of the World. Find inner peace on the banks of the Ganges, engage in white-water rafting, and witness the mystical Ganga Aarti at sunset.",
    highlights: ["Ganga Aarti Ceremony", "White-water Rafting", "Yoga and Meditation Class", "Ram Jhula & Laxman Jhula"]
  },
  { 
    id: 29, 
    title: "Assi Ghat Varanasi", 
    location: "Varanasi, India", 
    category: "India",
    price: "₹18,000", 
    duration: "3 Days", 
    image: "https://images.unsplash.com/photo-1561359313-0639aad49ca6?auto=format&fit=crop&w=800&q=80",
    description: "Journey to Earth's oldest living city. Experience the deep spirituality of the burning ghats, ancient temples, and the mesmerizing morning boat rides on the holy Ganges.",
    highlights: ["Morning Boat Ride", "Kashi Vishwanath Temple", "Sarnath Day Trip", "Evening Aarti Viewing"]
  },
  { 
    id: 30, 
    title: "Hampi Ruins", 
    location: "Hampi, India", 
    category: "India",
    price: "₹28,000", 
    duration: "5 Days", 
    image: "https://plus.unsplash.com/premium_photo-1697730337612-8bd916249e30?q=80&w=1171&auto=format&fit=crop",
    description: "A boulder-strewn landscape of ancient empire. Explore the spectacular ruins of the Vijayanagara Empire, mystical stone temples, and stunning sunset views from Matanga Hill.",
    highlights: ["Vitthala Temple Stone Chariot", "Virupaksha Temple VIP", "Sunset from Matanga Hill", "Tungabhadra River Coracle Ride"]
  },
  { 
    id: 31, 
    title: "Golden Temple Amritsar", 
    location: "Amritsar, India", 
    category: "India",
    price: "₹12,000", 
    duration: "2 Days", 
    image: "https://plus.unsplash.com/premium_photo-1697730396642-7a338ffc2852?q=80&w=1170&auto=format&fit=crop",
    description: "Visit the spiritual heart of the Sikh faith. Experience the divine tranquility of the Golden Temple and the patriotic fervor of the Wagah Border ceremony.",
    highlights: ["Golden Temple Palki Sahib", "Langar Seva Experience", "Wagah Border Ceremony", "Jallianwala Bagh Memorial"]
  },
  { 
    id: 32, 
    title: "Solang Valley Manali", 
    location: "Manali, India", 
    category: "India",
    price: "₹24,000", 
    duration: "4 Days", 
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
    description: "Escape to the snow-capped paradise of Himachal. Enjoy adventure sports in Solang Valley, hot springs in Vashisht, and the charming old Manali market.",
    highlights: ["Atal Tunnel Drive", "Solang Valley Paragliding", "Hadimba Devi Temple", "Old Manali Cafe Crawl"]
  },
];
