import React from 'react';
import { Link } from 'react-router';
import { Search, MapPin, Star, ArrowUpRight, Home as HomeIcon, Shield, Clock, User } from 'lucide-react';
import { ROUTES } from '../../../constants/routes';
import { MOCK_CATEGORIES } from '../../../constants/mockData';
import { APP_COPY } from '../../../constants/messages';

export const Home: React.FC = () => {
  const categories = ['Everyday services', 'Outdoor', 'Exterior', 'Interior', 'Renovation'];
  const [activeTab, setActiveTab] = React.useState('Everyday services');

  return (
    <div className="flex-1 w-full flex flex-col bg-surface">
      <section className="relative w-full h-[700px] overflow-hidden bg-gray-950">
        {/* Person image pinned to the right side */}
        <img
          src="/hero.png"
          alt="Service Professional"
          className="absolute right-0 top-0 h-full object-cover object-left"
          style={{ width: '65%' }}
        />

        {/* Left-to-right gradient: dark on left (text area), fades to transparent on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-gray-950/10" />

        <div className="relative z-10 h-full max-w-[1600px] mx-auto flex items-center px-6 md:px-16">
          <div className="max-w-lg">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-[1.1] tracking-tight">
              Find Home Service <br />
              Experts Near You
            </h1>
            <p className="text-sm md:text-base text-white/80 mb-8 leading-relaxed">
              Browse verified professionals, compare services, and hire with confidence.<br />
              Every expert is certified, vetted, and ready to help with your home needs.
            </p>

            <div className="bg-white/10 backdrop-blur-sm rounded-3xl sm:rounded-full border border-white/25 flex flex-col sm:flex-row sm:items-center w-full max-w-lg">
              <div className="flex-[1.5] flex items-center px-5 py-4 sm:py-3 border-b sm:border-b-0 sm:border-r border-white/20">
                <input
                  type="text"
                  placeholder="What service do you need?"
                  className="bg-transparent border-none outline-none w-full text-white placeholder:text-white/60 font-medium text-sm"
                />
              </div>
              <div className="flex-[1.2] flex items-center px-5 sm:px-6 py-4 sm:py-3 relative">
                <MapPin className="text-white/50 mr-2 shrink-0" size={16} />
                <input
                  type="text"
                  defaultValue="Srinagar, Kashmir"
                  placeholder="Enter your location"
                  className="bg-transparent border-none outline-none w-full text-white placeholder:text-white/60 font-medium text-sm pr-12"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2">
                  <button className="bg-accent text-accent-foreground p-2 sm:p-2.5 rounded-full hover:brightness-110 transition-all flex items-center justify-center shadow-md">
                    <Search size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-6 md:px-16 max-w-[1600px] mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <h2 className="text-4xl font-bold text-primary">Browse by category</h2>

          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${activeTab === cat
                  ? 'bg-muted text-primary shadow-sm'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_CATEGORIES.map(category => (
            <Link
              key={category.id}
              to={`/services/${category.slug}`}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden mb-6 shadow-lg">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-surface/90 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-md">
                  <ArrowUpRight size={20} className="text-primary" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {category.name}
                </h3>
                <div className="flex items-center gap-1">
                  <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  <span className="text-sm font-bold text-primary">{(category as any).rating}</span>
                  <span className="text-sm text-muted-foreground">({(category as any).reviews})</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Home Projects Section */}
      <section className="py-16 px-6 md:px-16 max-w-[1600px] mx-auto w-full">
        <h2 className="text-3xl font-bold text-primary mb-10">Popular home projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: 'Drywall & Insulation', price: '₹250', rating: '4.8', image: '/drywall.png' },
            { title: 'Flooring & Hardwood', price: '₹250', rating: '4.8', image: '/flooring.png', active: true },
            { title: 'Handyperson for small project', price: '₹250', rating: '4.8', image: '/handyperson.png' },
          ].map((project, i) => (
            <div key={i} className="flex flex-col group">
              <div className="aspect-[1.5/1] rounded-3xl overflow-hidden mb-5 shadow-md">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex items-start justify-between mb-2 gap-4">
                <h3 className="text-lg font-bold text-primary leading-tight">{project.title}</h3>
                <div className="flex items-center gap-1 shrink-0 mt-0.5">
                  <Star className="text-yellow-400 fill-yellow-400" size={14} />
                  <span className="text-sm font-bold text-primary">{project.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-auto pt-2">
                <span className="text-2xl font-bold text-primary">{project.price}</span>
                <button className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${project.active ? 'bg-accent text-accent-foreground' : 'bg-muted text-primary hover:bg-muted/80'}`}>
                  Book now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tip-top Shape Section */}
      <section className="py-16 px-6 md:px-16 max-w-[1600px] mx-auto w-full">
        <h2 className="text-3xl font-bold text-primary mb-10">Keep your home in tip-top shape</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: 'Fixtures & Pipes Repair/ Replace', price: '₹250', rating: '4.8', image: '/plumbing.png' },
            { title: 'Roof Installation & Repair', price: '₹250', rating: '4.8', image: '/roof.png', active: true },
            { title: 'Bathroom Remodel', price: '₹250', rating: '4.8', image: '/bathroom.png' },
          ].map((project, i) => (
            <div key={i} className="flex flex-col group">
              <div className="aspect-[1.5/1] rounded-3xl overflow-hidden mb-5 shadow-md">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="flex items-start justify-between mb-2 gap-4">
                <h3 className="text-lg font-bold text-primary leading-tight">{project.title}</h3>
                <div className="flex items-center gap-1 shrink-0 mt-0.5">
                  <Star className="text-yellow-400 fill-yellow-400" size={14} />
                  <span className="text-sm font-bold text-primary">{project.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-auto pt-2">
                <span className="text-2xl font-bold text-primary">{project.price}</span>
                <button className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${project.active ? 'bg-accent text-accent-foreground' : 'bg-muted text-primary hover:bg-muted/80'}`}>
                  Book now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fixed Price Banner Section */}
      <section className="py-16 px-6 md:px-16 max-w-[1600px] mx-auto w-full">
        <div className="bg-[#f3f4f6] rounded-[40px] overflow-hidden flex flex-col md:flex-row items-center">
          <div className="flex-1 p-12 md:p-20">
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 text-xs font-bold text-primary mb-6">
              Fixed Price Service
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">
              Looking to book a fixed price service?
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-md leading-relaxed">
              Focus your redesign journey with our decent cost administration, custom made for accuracy and reasonableness. Embrace inner harmony as we explore your structure and space prerequisites with straightforward expenses and unrivaled skill. Your dream space awaits, hassle-free and on budget.
            </p>
            <ul className="space-y-4 mb-10">
              {['See your price', 'Book a time', 'Pay online'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-primary font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <button className="bg-accent text-accent-foreground px-10 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all shadow-lg">
              Shop Services
            </button>
          </div>
          <div className="flex-1 h-full min-h-[400px]">
            <img src="/fixed_worker.png" alt="Worker" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Popular Cost Guides Section */}
      <section className="py-16 px-6 md:px-16 max-w-[1600px] mx-auto w-full">
        <h2 className="text-3xl font-bold text-primary mb-12 text-center">Popular cost guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Kitchen Remodel Cost', desc: 'The average homeowner spends ₹26,128 on a kitchen remodel', icon: <Search size={24} /> },
            { title: 'Cost to Build a House', desc: 'The average homeowner spends ₹26,128 on a kitchen remodel', icon: <HomeIcon size={24} /> },
            { title: 'Roof Replacement Cost', desc: 'The average homeowner spends ₹26,128 on a kitchen remodel', icon: <Shield size={24} /> },
            { title: 'Water Heater Replacement', desc: 'The average homeowner spends ₹26,128 on a kitchen remodel', icon: <Clock size={24} /> },
            { title: 'Bathroom Remodel Cost', desc: 'The average homeowner spends ₹26,128 on a kitchen remodel', icon: <Star size={24} /> },
            { title: 'Solar Panel Cost', desc: 'The average homeowner spends ₹26,128 on a kitchen remodel', icon: <Search size={24} /> },
            { title: 'Flooring Remodel Cost', desc: 'The average homeowner spends ₹26,128 on a kitchen remodel', icon: <MapPin size={24} /> },
            { title: 'Bedroom Remodel Cost', desc: 'The average homeowner spends ₹26,128 on a kitchen remodel', icon: <User size={24} /> },
          ].map((guide, i) => (
            <div key={i} className="p-8 bg-[#f9fafb] rounded-[32px] border border-border/50 flex flex-col items-center text-center group hover:bg-surface hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-surface rounded-2xl flex items-center justify-center mb-6 shadow-sm text-primary group-hover:bg-accent transition-colors">
                {guide.icon}
              </div>
              <h3 className="text-lg font-bold text-primary mb-3">{guide.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{guide.desc}</p>
              <button className="text-xs font-bold text-primary border border-border px-4 py-2 rounded-full hover:bg-muted transition-colors">
                More Cost Guides
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Service Pro Banner Section */}
      <section className="py-8 px-6 md:px-16 max-w-[1600px] mx-auto w-full">
        <div className="bg-accent rounded-[40px] overflow-hidden flex flex-col md:flex-row items-center relative min-h-[450px]">
          <div className="flex-1 p-12 md:p-20 relative z-10">
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 leading-tight max-w-lg">
              Are You a Home Improvement or Service Pro?
            </h2>
            <p className="text-primary/70 text-lg mb-10 max-w-sm">
              Find out how {APP_COPY.appName} can help your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 bg-surface/50 backdrop-blur-md p-2 rounded-full border border-surface/30 max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border-none outline-none px-6 py-3 text-primary placeholder:text-primary/50 flex-1 font-medium"
              />
              <button className="bg-primary text-surface px-6 py-3 rounded-full font-bold hover:bg-primary/90 transition-colors">
                Join Our Pro Network
              </button>
            </div>
          </div>
          <div className="flex-1 h-full relative min-h-[400px] w-full flex items-end justify-center md:justify-end">
            <img
              src="/pro_worker.png"
              alt="Service Pro"
              className="h-full object-contain md:absolute md:bottom-0 md:right-0 max-h-[500px]"
            />
          </div>
        </div>
      </section>

      {/* Popular Remodelling Projects Section */}
      <section className="py-16 px-6 md:px-16 max-w-[1600px] mx-auto w-full">
        <h2 className="text-3xl font-bold text-primary mb-12 text-center">Popular remodelling projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Bathroom Remodel', price: '₹290', date: '21 August - 01 September', duration: '30 Days', image: '/remodel_bath.png' },
            { title: 'Kitchen Remodel', price: '₹290', date: '21 August - 01 September', duration: '30 Days', image: '/remodel_kitchen.png' },
            { title: 'New Decks & Porches', price: '₹290', date: '21 August - 01 September', duration: '30 Days', image: '/remodel_living.png' },
            { title: 'Solar Panel Remodel', price: '₹290', date: '21 August - 01 September', duration: '30 Days', image: '/remodel_solar.png' },
          ].map((item, i) => (
            <div key={i} className="relative aspect-[3/4] rounded-[32px] overflow-hidden group shadow-lg">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full">{item.duration}</span>
              </div>
              <div className="absolute top-4 right-4">
                <div className="bg-white/20 backdrop-blur-md text-white p-1 rounded-full">
                  <Star size={12} className="fill-white" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white/60 text-xs mb-1 font-medium">{item.date}</p>
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  <span className="text-white font-bold text-lg">{item.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <button className="border border-border text-primary px-10 py-3 rounded-full font-bold hover:bg-muted transition-colors">
            Explore all Projects
          </button>
        </div>
      </section>

      {/* Popular Cities Section */}
      <section className="py-20 px-6 md:px-16 max-w-[1600px] mx-auto w-full border-t border-border/50">
        <h2 className="text-3xl font-bold text-primary mb-12">Popular Cities</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-3 gap-x-8">
          {[
            'Albany', 'Asheville', 'Atlanta', 'Austin', 'Baltimore', 'Birmingham', 'Boston', 'Charlotte', 'Chicago', 'Cincinnati', 'Columbus', 'Dallas',
            'Denver', 'Detroit', 'El Paso', 'Fort Lauderdale', 'Fort Worth', 'Fresno', 'Grand Rapids', 'Greensboro', 'Harrisburg', 'Hartford', 'Houston', 'Indianapolis',
            'Jacksonville', 'Kansas City', 'Las Vegas', 'Long Beach', 'Los Angeles', 'Louisville', 'Madison', 'Memphis', 'Miami', 'Milwaukee', 'Minneapolis', 'Modesto',
            'Nashville', 'New Orleans', 'New York', 'Orlando', 'Philadelphia', 'Phoenix', 'Pittsburgh', 'Portland', 'Providence', 'Raleigh', 'Sacramento', 'Saint Louis',
            'Saint Paul', 'Salt Lake City', 'San Antonio', 'San Diego', 'San Francisco', 'San Jose', 'Seattle', 'Tampa', 'Tucson', 'Virginia Beach', 'Washington DC', 'Winston-Salem'
          ].map((city, i) => (
            <Link key={i} to={`/services?city=${city}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {city}
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
};
