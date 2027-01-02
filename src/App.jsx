
import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  Headphones,
  CalendarCheck,
  Building2,
  X,
  Menu,
  MessageCircle,
  ArrowRight,
  Globe,
  Car,
  Users,
  Briefcase,
  Snowflake,
} from 'lucide-react';
import prius from './assets/prius.jpeg';
import vezal from './assets/vezal.jpeg';
import kdhhiace from './assets/kdhhiace.jpeg';
import kdh from './assets/kdh.jpeg';
import bus from './assets/bus.jpeg';

// Replace with your imported logo asset if bundling locally, e.g. import logoImg from './assets/glanka-logo.jpeg';
const LOGO_URL = '';

const TOUR_CATEGORIES = [
  {
    id: 1,
    title: 'Honeymoon Tours',
    tag: 'Romance',
    duration: '7–10 Days',
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80',
    desc: 'Secluded boutique villas, hill country retreats, and golden sunset beaches.',
  },
  {
    id: 2,
    title: 'Beach Tours',
    tag: 'Coastal',
    duration: '5–8 Days',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    desc: 'Unwind on the palm-fringed shores of Mirissa, Bentota, and Trincomalee.',
  },
  {
    id: 3,
    title: 'Cultural Tours',
    tag: 'Heritage',
    duration: '6–9 Days',
    image: 'https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=800&q=80',
    desc: 'Explore Sigiriya Rock Fortress, ancient Polonnaruwa, and Kandy’s Temple of the Tooth.',
  },
  {
    id: 4,
    title: 'Wildlife Tours',
    tag: 'Safari',
    duration: '5–7 Days',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=800&q=80',
    desc: 'Spot leopards in Yala, wild elephants in Minneriya, and blue whales off the coast.',
  },
  {
    id: 5,
    title: 'Hill Country Tours',
    tag: 'Nature',
    duration: '4–6 Days',
    image: 'https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?auto=format&fit=crop&w=800&q=80',
    desc: 'Scenic train rides through misty tea plantations in Ella and Nuwara Eliya.',
  },
  {
    id: 6,
    title: 'Adventure Tours',
    tag: 'Active',
    duration: '7–12 Days',
    image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=800&q=80',
    desc: 'White-water rafting in Kitulgala, surfing in Arugam Bay, and hiking Adam’s Peak.',
  },
  {
    id: 7,
    title: 'Family Tours',
    tag: 'Family',
    duration: '8–10 Days',
    image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80',
    desc: 'Kid-friendly itineraries combining gentle safaris, beaches, and cultural fun.',
  },
  {
    id: 8,
    title: 'Ayurvedic Tours',
    tag: 'Wellness',
    duration: '7–14 Days',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
    desc: 'Rejuvenate with authentic Sri Lankan wellness retreats and herbal therapies.',
  },
];

const VEHICLES = [
  {
    id: 'prius',
    name: 'Toyota Prius',
    type: 'Hybrid Sedan',
    passengers: '2 Passengers',
    luggage: '2 Bags',
    ac: 'AC',
    rate: '$60 USD / Day',
    image: prius,
  },
  {
    id: 'vezel',
    name: 'Honda Vezel',
    type: 'Compact SUV',
    passengers: '2 Passengers',
    luggage: '3 Bags',
    ac: 'AC',
    rate: '$70 USD / Day',
    image: vezal,
  },
  {
    id: 'kdh',
    name: 'Toyota KDH',
    type: 'Standard Van',
    passengers: '4–6 Passengers',
    luggage: '4 Bags',
    ac: 'AC',
    rate: '$80 USD / Day',
    image: kdh,
  },
  {
    id: 'kdh-high-roof',
    name: 'Toyota KDH High Roof',
    type: 'High Roof Van',
    passengers: '6–9 Passengers',
    luggage: 'Spacious Luggage',
    ac: 'AC',
    rate: '$100 USD / Day',
    image: kdhhiace,
  },
  {
    id: 'tourist-bus',
    name: 'Tourist Bus',
    type: 'Mini Bus / Coach',
    passengers: '10–16 Passengers',
    luggage: 'Large Luggage Capacity',
    ac: 'Dual AC',
    rate: '$120 USD / Day',
    image: bus,
  },
];

const BENEFITS = [
  { icon: Clock, text: '24/7 operating travel counter at the airport' },
  { icon: Headphones, text: '24/7 dedicated call center & live support' },
  { icon: ShieldCheck, text: 'Hassle-free, secure, and seamless booking' },
  { icon: CalendarCheck, text: 'Free cancellation up to 24 hours on transport' },
  { icon: Building2, text: 'Partnered with 600+ health & safety audited hotels' },
];

const STATS = [
  { value: '50+', label: 'Years of Industry Experience' },
  { value: '250+', label: 'Dedicated Staff Members' },
  { value: '180+', label: 'Licensed Chauffeur Guides' },
  { value: '300+', label: 'Modern Fleet Vehicles' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquireOpen, setInquireOpen] = useState(false);
  const [waOpen, setWaOpen] = useState(false);
  const [selectedTour, setSelectedTour] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [formData, setFormData] = useState({ name: '', email: '', travelers: '2', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const tags = ['All', 'Romance', 'Coastal', 'Heritage', 'Safari', 'Nature', 'Active', 'Family', 'Wellness'];

  const filteredTours =
    activeFilter === 'All'
      ? TOUR_CATEGORIES
      : TOUR_CATEGORIES.filter((tour) => tour.tag === activeFilter);

  const openInquiry = (label = '') => {
    setSelectedTour(label);
    setSubmitted(false);
    setInquireOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* Header / Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-slate-900/80 backdrop-blur-md text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 font-bold text-xl tracking-wide">
            {LOGO_URL ? (
              <img src={LOGO_URL} alt="G Lanka Tours logo" className="h-10 w-10 rounded-full object-cover bg-white" />
            ) : (
              <span className="h-9 w-9 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-300 font-extrabold">
                G
              </span>
            )}
            <span>
              <span className="text-emerald-400">G-Lanka</span> Tours
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <a href="#home" className="hover:text-emerald-400 transition">Home</a>
            <a href="#why-us" className="hover:text-emerald-400 transition">Why Us</a>
            <a href="#tours" className="hover:text-emerald-400 transition">Tour Categories</a>
            <a href="#vehicles" className="hover:text-emerald-400 transition">Vehicles</a>
            <a href="#contact" className="hover:text-emerald-400 transition">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button className="flex items-center gap-1 text-xs border border-white/30 px-2.5 py-1.5 rounded-full hover:bg-white/10 transition">
              <Globe className="w-3.5 h-3.5" /> EN
            </button>
            <button
              onClick={() => openInquiry('')}
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-5 py-2 rounded-full transition cursor-pointer"
            >
              INQUIRE
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-white/10 px-4 py-4 space-y-3 text-sm">
            <a href="#home" onClick={() => setMenuOpen(false)} className="block hover:text-emerald-400">Home</a>
            <a href="#why-us" onClick={() => setMenuOpen(false)} className="block hover:text-emerald-400">Why Us</a>
            <a href="#tours" onClick={() => setMenuOpen(false)} className="block hover:text-emerald-400">Tour Categories</a>
            <a href="#vehicles" onClick={() => setMenuOpen(false)} className="block hover:text-emerald-400">Vehicles</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="block hover:text-emerald-400">Contact</a>
            <button
              onClick={() => {
                setMenuOpen(false);
                openInquiry('');
              }}
              className="w-full bg-emerald-500 text-white font-semibold py-2 rounded-full mt-2"
            >
              INQUIRE NOW
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[88vh] flex items-center justify-center text-white bg-slate-800">
        <img
          src="https://images.unsplash.com/photo-1586613835341-78c143aef52c?auto=format&fit=crop&w=1600&q=80"
          alt="Scenic Sri Lanka tea plantation train"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/45 to-slate-900/75" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="uppercase tracking-[0.25em] text-emerald-300 text-xs sm:text-sm font-semibold mb-3">
            Sri Lanka’s Destination Specialists
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-5">
            Experience the Enchantment of Sri Lanka
          </h1>
          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto mb-8">
            Tailor-made holidays, honeymoons, wildlife safaris, and cultural journeys crafted by local experts with decades of excellence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#tours"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-7 py-3 rounded-full flex items-center gap-2 transition"
            >
              Explore Tours <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#vehicles"
              className="bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/40 text-white font-semibold px-7 py-3 rounded-full transition"
            >
              View Vehicle Rates
            </a>
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section id="why-us" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Why Book With Us?
            </h2>
            <p className="text-slate-600">
              We customize every itinerary to fit your preferences, ensuring a safe, seamless, and unforgettable journey across the island.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center flex flex-col items-center gap-3 hover:shadow-md transition"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium text-slate-700 leading-snug">{item.text}</p>
                </div>
              );
            })}
          </div>

          {/* Stats Strip */}
          <div className="bg-emerald-900 text-white rounded-3xl p-8 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {STATS.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-4xl font-bold text-emerald-300 mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-emerald-100 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tour Categories */}
      <section id="tours" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Tour Categories
            </h2>
            <p className="text-slate-600">
              We craft seamless journeys to iconic landmarks and hidden gems throughout Sri Lanka.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                  activeFilter === tag
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredTours.map((tour) => (
              <div
                key={tour.id}
                className="group rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm hover:shadow-lg transition flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={`${tour.title} in Sri Lanka (${tour.duration})`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/70 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                    {tour.duration}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 mb-1.5">{tour.title}</h3>
                  <p className="text-sm text-slate-600 mb-4 flex-1">{tour.desc}</p>
                  <button
                    onClick={() => openInquiry(tour.title)}
                    className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm flex items-center gap-1 cursor-pointer"
                  >
                    Explore & Inquire <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Rental Price List */}
      <section id="vehicles" className="py-20 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-3">
              <Car className="w-3.5 h-3.5" /> Daily Rates (USD)
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Vehicle Rental Price List
            </h2>
            <p className="text-slate-600">
              Explore Sri Lanka in comfort & style with well-experienced, friendly chauffeur drivers and 24/7 customer support.
            </p>
          </div>

          <div className="space-y-4">
            {VEHICLES.map((vehicle) => (
              <div
                key={vehicle.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition p-4 sm:p-5 flex flex-col md:flex-row items-center gap-5"
              >
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  loading="lazy"
                  className="w-full md:w-48 h-32 object-cover rounded-xl shrink-0"
                />

                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-center md:justify-start mb-2">
                    <h3 className="text-xl font-bold text-slate-900">{vehicle.name}</h3>
                    <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full w-fit mx-auto sm:mx-0">
                      {vehicle.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-1.5 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-emerald-600" /> {vehicle.passengers}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Snowflake className="w-4 h-4 text-emerald-600" /> {vehicle.ac}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-emerald-600" /> {vehicle.luggage}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center md:items-end gap-2.5 shrink-0">
                  <div className="bg-slate-900 text-amber-300 font-bold text-base sm:text-lg px-5 py-2 rounded-full">
                    {vehicle.rate}
                  </div>
                  <button
                    onClick={() => openInquiry(`Vehicle: ${vehicle.name} (${vehicle.rate})`)}
                    className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 inline-flex items-center gap-1 cursor-pointer"
                  >
                    Book Vehicle <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-slate-900 text-white rounded-2xl p-5 text-center space-y-1.5">
            <p className="text-sm sm:text-base font-bold tracking-wide text-amber-300">
              ★ SPECIAL NOTE: ROUND TOURS ONLY ★
            </p>
            <p className="text-xs sm:text-sm text-slate-300">
              *Rates exclude driver allowances and highway tolls. Contact us for custom tour packages.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-slate-300 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-slate-800">
          <div>
            <h3 className="text-white text-xl font-bold mb-3">
              <span className="text-emerald-400">G Lanka</span> TOURS
            </h3>
            <div className="space-y-2.5 text-sm">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" />
                No 1, Beddagewatta, Kondeniya, Dickwella, Sri Lanka
              </p>
              <p className="flex flex-wrap items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/94779342734"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-400"
                >
                  +94 77 934 2 734
                </a>
                <span className="text-slate-600">/</span>
                <a
                  href="https://wa.me/94765545881"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-400"
                >
                  +94 76 554 5881
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                toursglanka@gmail.com
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://web.facebook.com/profile.php?id=61598378334517"
                target="_blank"
                rel="noreferrer"
                aria-label="G Lanka Tours on Facebook"
                className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 hover:bg-emerald-500 hover:border-emerald-500 hover:text-white transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.8V22h3.2z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/toursglanka/"
                target="_blank"
                rel="noreferrer"
                aria-label="G Lanka Tours on Instagram"
                className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200 hover:bg-emerald-500 hover:border-emerald-500 hover:text-white transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 uppercase text-xs tracking-wider">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li><a href="#home" className="hover:text-emerald-400">Home</a></li>
              <li><a href="#tours" className="hover:text-emerald-400">Tour Categories</a></li>
              <li><a href="#vehicles" className="hover:text-emerald-400">Vehicle Rates</a></li>
              <li><a href="#why-us" className="hover:text-emerald-400">About Us</a></li>
              <li><a href="#contact" className="hover:text-emerald-400">Contact Us</a></li>
              <li>
                <a
                  href="https://web.facebook.com/profile.php?id=61598378334517"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-400"
                >
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 uppercase text-xs tracking-wider">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-3">Get seasonal offers and Sri Lanka travel guides.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Subscribed to newsletter!');
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} G Lanka Tours. All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Popover */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2.5">
        {waOpen && (
          <div className="bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 p-3 w-64 space-y-2">
            <div className="flex items-center justify-between px-1 pb-1 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                WhatsApp Support
              </span>
              <button
                type="button"
                onClick={() => setWaOpen(false)}
                aria-label="Close WhatsApp options"
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <a
              href="https://wa.me/94779342734"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-50 transition text-sm"
            >
              <div>
                <div className="font-semibold text-slate-900">Tours & Packages</div>
                <div className="text-xs text-slate-500">+94 77 934 2 734</div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-600" />
            </a>

            <a
              href="https://wa.me/94765545881"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-emerald-50 transition text-sm"
            >
              <div>
                <div className="font-semibold text-slate-900">Vehicle Rentals</div>
                <div className="text-xs text-slate-500">+94 76 554 5881</div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-600" />
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={() => setWaOpen((prev) => !prev)}
          aria-label="Open WhatsApp numbers"
          className="bg-green-500 hover:bg-green-600 text-white p-3.5 rounded-full shadow-lg transition hover:scale-105 cursor-pointer"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>

      {/* Inquiry Modal */}
      {inquireOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setInquireOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">Inquiry Received!</h3>
                <p className="text-sm text-slate-600 mb-5">
                  Our Sri Lanka travel team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setInquireOpen(false)}
                  className="bg-emerald-600 text-white px-6 py-2 rounded-full text-sm font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {selectedTour ? `Inquire: ${selectedTour}` : 'Plan Your Sri Lanka Trip'}
                </h3>
                <p className="text-sm text-slate-500 mb-4">Tell us a bit about your dream holiday.</p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <input
                    type="number"
                    min="1"
                    placeholder="Number of Travelers"
                    value={formData.travelers}
                    onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <textarea
                    rows="3"
                    placeholder="Preferred dates, places (Ella, Sigiriya, Yala...), or special requests"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg px-3.5 py-2 text-sm focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg text-sm transition cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}