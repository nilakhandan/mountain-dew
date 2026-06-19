import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronRight, Play, Instagram, Twitter, Facebook, Youtube, Zap, Globe, Award, Users, ArrowRight, Quote } from 'lucide-react';

// Particle Component
const Particles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 15,
    duration: 15 + Math.random() * 10,
    size: Math.random() * 4 + 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-neon-green/40"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animation: `particle ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

// Animated Counter Component
const AnimatedCounter = ({ end, suffix = '', duration = 2000 }: { end: number; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref} className="font-display text-6xl md:text-7xl font-black text-neon-green">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'Flavors', 'Story', 'Gallery', 'Contact'];

  return (
    <>
      {/* Top Bar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-dew-dark/95 backdrop-blur-xl shadow-lg'
            : 'bg-dew-dark/80 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-center h-20">
            {/* Logo - Centered */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-4 group"
            >
              <h1 className="font-display text-2xl md:text-3xl font-black tracking-wider shimmer-text">
                MOUNTAIN DEW
              </h1>
              <div className="relative">
                <Menu
                  className={`w-6 h-6 text-neon-green transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
                  }`}
                />
                <X
                  className={`w-6 h-6 text-neon-green absolute top-0 left-0 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Top-Down Navigation Menu */}
      <div
        className={`fixed top-20 left-0 right-0 z-40 overflow-hidden transition-all duration-500 ${
          isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-dew-dark/98 backdrop-blur-2xl">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-neon-green/5 via-transparent to-transparent" />

          {/* Decorative elements */}
          <div className="absolute top-1/4 left-10 w-64 h-64 bg-neon-green/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-green-600/10 rounded-full blur-[80px]" />
        </div>

        <div className="relative min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center">
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link, index) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`font-display text-3xl md:text-5xl lg:text-6xl font-black tracking-wide transition-all duration-500 hover:scale-105 ${
                  isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
                }`}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 100 + 100}ms` : '0ms',
                }}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="group relative">
                  <span className="text-white/80 group-hover:text-neon-green transition-colors duration-300">
                    {link}
                  </span>
                  <span className="absolute -bottom-2 left-0 w-0 h-1 bg-neon-green shadow-neon transition-all duration-300 group-hover:w-full" />
                </span>
              </a>
            ))}
          </nav>

          {/* Bottom decorative text */}
          <div
            className={`absolute bottom-12 left-1/2 -translate-x-1/2 text-center transition-all duration-700 ${
              isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: isMenuOpen ? '600ms' : '0ms' }}
          >
            <p className="font-display text-lg text-white/40 tracking-[0.3em] uppercase">
              Drink The Dew. Live The Moment.
            </p>
          </div>
        </div>
      </div>

      {/* Overlay backdrop */}
      <div
        className={`fixed inset-0 z-30 bg-black/50 transition-opacity duration-500 ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />
    </>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dew-dark via-dew-dark-medium to-black">
        <div className="absolute inset-0 bg-gradient-to-t from-dew-dark via-transparent to-transparent" />

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neon-green/20 rounded-full blur-[128px] animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-green-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-neon-green/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Particles */}
      <Particles />

      {/* Wave Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
        <svg className="absolute bottom-0 w-[200%] animate-wave" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,60 C300,100 600,20 1200,60 C1800,100 2400,20 2400,60 L2400,120 L0,120 Z"
            fill="rgba(124, 252, 0, 0.05)"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          {/* Main Title */}
          <h1 className="font-display text-5xl md:text-8xl lg:text-9xl font-black tracking-tight mb-4">
            <span className="shimmer-text">MOUNTAIN DEW</span>
          </h1>

          {/* Tagline */}
          <p className="font-display text-2xl md:text-4xl lg:text-5xl font-bold text-white/90 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            FUEL YOUR <span className="text-neon-green text-glow">ADVENTURE</span>
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            Bold taste. Unlimited energy. Unforgettable moments.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <a href="#flavors" className="btn-primary group flex items-center gap-2">
              Explore Flavors
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#story" className="btn-secondary flex items-center gap-2">
              <Play className="w-5 h-5" />
              Learn More
            </a>
          </div>
        </div>

        {/* Hero Product Image */}
        <div className="mt-16 relative animate-float">
          <div className="relative mx-auto w-64 h-80 md:w-80 md:h-96">
            <img
              src="https://images.unsplash.com/photo-1622483767039-c5e6b9e4d2a9?w=400&h=600&fit=crop&q=80"
              alt="Mountain Dew Bottle"
              className="absolute inset-0 w-full h-full object-contain drop-shadow-2xl"
              style={{ filter: 'drop-shadow(0 0 60px rgba(124, 252, 0, 0.4))' }}
            />
            {/* Glow effect behind bottle */}
            <div className="absolute inset-0 bg-neon-green/30 blur-3xl rounded-full" />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
        <div className="w-8 h-12 rounded-full border-2 border-neon-green/50 flex justify-center pt-2">
          <div className="w-1 h-3 bg-neon-green rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

// Timeline Item Component
const TimelineItem = ({ year, title, description, index }: { year: string; title: string; description: string; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative pl-8 md:pl-0 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline Line */}
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-green/50 via-neon-green/20 to-transparent md:-translate-x-1/2" />

      {/* Timeline Dot */}
      <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-neon-green rounded-full shadow-neon md:-translate-x-1/2" />
      <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-neon-green rounded-full animate-ping md:-translate-x-1/2" style={{ animationDuration: '2s' }} />

      {/* Content */}
      <div className={`glass-card p-6 md:w-5/12 ${index % 2 === 0 ? 'md:mr-auto md:ml-auto md:pl-12' : 'md:ml-auto md:mr-auto md:pr-12'}`}>
        <span className="text-neon-green font-display font-bold text-lg">{year}</span>
        <h3 className="text-white font-bold text-xl mt-2 mb-3">{title}</h3>
        <p className="text-white/70 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

// Story Section
const StorySection = () => {
  const timelineData = [
    {
      year: '1940s',
      title: 'The Origins',
      description: 'Mountain Dew was created in Knoxville, Tennessee as a mixer for whiskey. Little did they know it would become a global phenomenon.',
    },
    {
      year: '1960s',
      title: 'National Growth',
      description: 'PepsiCo acquired the brand and launched it nationwide, introducing the world to the bold citrus taste.',
    },
    {
      year: '1990s',
      title: 'Pop Culture Icon',
      description: 'Mountain Dew became synonymous with extreme sports, gaming, and youth culture, sponsoring major events and athletes.',
    },
    {
      year: '2000s',
      title: 'Global Expansion',
      description: 'New flavors and innovations propelled Mountain Dew to over 50 countries, becoming a billion-dollar brand.',
    },
    {
      year: 'Today',
      title: 'The Legend Continues',
      description: 'Mountain Dew remains the #1 citrus soft drink, inspiring millions to fuel their adventures daily.',
    },
  ];

  return (
    <section id="story" className="relative py-32 bg-dew-dark overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-dew-dark via-dew-dark/50 to-transparent" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-neon-green/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-green-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-display text-4xl md:text-6xl font-black mb-6">
            <span className="shimmer-text">OUR STORY</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From a small-town mixer to a global icon – the journey of Mountain Dew
          </p>
        </div>

        {/* Timeline */}
        <div className="relative space-y-16 md:space-y-24">
          {timelineData.map((item, index) => (
            <TimelineItem key={item.year} {...item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Flavor Card Component
const FlavorCard = ({ name, description, image, color, index }: { name: string; description: string; image: string; color: string; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`glass-card overflow-hidden transition-all duration-500 ${
          isHovered ? 'scale-[1.02] shadow-neon-lg' : ''
        }`}
        style={{
          boxShadow: isHovered ? `0 0 40px ${color}40` : undefined,
        }}
      >
        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={name}
            className={`w-full h-full object-cover transition-transform duration-700 ${
              isHovered ? 'scale-110' : ''
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dew-dark via-dew-dark/50 to-transparent" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(circle at 50% 100%, ${color}, transparent 50%)`,
            }}
          />
        </div>

        {/* Content */}
        <div className="relative p-6">
          <div
            className="absolute top-0 left-6 right-6 h-px"
            style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
          />

          <h3 className="font-display text-2xl font-bold mb-3" style={{ color }}>
            {name}
          </h3>
          <p className="text-white/70 text-sm leading-relaxed mb-4">{description}</p>

          <button className="flex items-center gap-2 text-sm font-medium group/btn" style={{ color }}>
            <span className="group-hover/btn:underline">Discover More</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Flavors Section
const FlavorsSection = () => {
  const flavors = [
    {
      name: 'Original',
      description: 'The classic citrus kick that started it all. Bold, refreshing, and unmistakably Mountain Dew.',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&h=800&fit=crop&q=80',
      color: '#7CFC00',
    },
    {
      name: 'Baja Blast',
      description: 'A tropical storm of flavor. Sweet lime meets mountain breeze in this legendary blend.',
      image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=600&h=800&fit=crop&q=80',
      color: '#00CED1',
    },
    {
      name: 'Code Red',
      description: 'Cherry meets citrus in this bold fusion. Red. Intense. Unstoppable.',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&h=800&fit=crop&q=80',
      color: '#DC143C',
    },
  ];

  return (
    <section id="flavors" className="relative py-32 bg-gradient-to-b from-dew-dark via-dew-dark-medium to-dew-dark overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #7CFC00 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-neon-green font-display text-sm tracking-[0.3em] uppercase">Taste The Difference</span>
          <h2 className="font-display text-4xl md:text-6xl font-black mt-4 mb-6">
            <span className="shimmer-text">FLAVOR EXPLOSION</span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Every flavor tells a story. Which one is your adventure?
          </p>
        </div>

        {/* Flavor Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {flavors.map((flavor, index) => (
            <FlavorCard key={flavor.name} {...flavor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    { value: 50, suffix: '+', label: 'Millions of Fans', icon: Users },
    { value: 170, suffix: '+', label: 'Countries Worldwide', icon: Globe },
    { value: 80, suffix: '+', label: 'Years of Legacy', icon: Award },
  ];

  return (
    <section className="relative py-24 bg-dew-dark overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-green/5 via-transparent to-neon-green/5" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-4">
                <stat.icon className="w-8 h-8 text-neon-green" />
              </div>
              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              <p className="text-white/70 font-display mt-2 tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Gallery Section
const GallerySection = () => {
  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f6?w=800&h=600&fit=crop&q=80', alt: 'Adventure' },
    { url: 'https://images.unsplash.com/photo-1606214174726-0c1c8d6d1e68?w=600&h=800&fit=crop&q=80', alt: 'Sports' },
    { url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop&q=80', alt: 'Mountains' },
    { url: 'https://images.unsplash.com/photo-1502904550040-7534593623e9?w=600&h=800&fit=crop&q=80', alt: 'Outdoor' },
    { url: 'https://images.unsplash.com/photo-1504280390367-361c6dffc7dd?w=800&h=600&fit=crop&q=80', alt: 'Action' },
    { url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop&q=80', alt: 'Nature' },
  ];

  return (
    <section id="gallery" className="relative py-32 bg-gradient-to-b from-dew-dark via-dew-dark-medium to-dew-dark overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-neon-green font-display text-sm tracking-[0.3em] uppercase">Visual Journey</span>
          <h2 className="font-display text-4xl md:text-6xl font-black mt-4 mb-6">
            <span className="shimmer-text">LIVE THE ADVENTURE</span>
          </h2>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((image, index) => (
            <GalleryItem key={index} {...image} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Gallery Item Component
const GalleryItem = ({ url, alt, index }: { url: string; alt: string; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative group overflow-hidden rounded-2xl transition-all duration-700 break-inside-avoid ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={url}
        alt={alt}
        className={`w-full transition-all duration-700 ${isHovered ? 'scale-110 brightness-110' : 'brightness-90'}`}
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t from-dew-dark via-dew-dark/30 to-transparent transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className={`absolute bottom-0 left-0 right-0 p-6 transition-all duration-500 ${
          isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <p className="font-display text-lg font-bold text-white">{alt}</p>
        <div className="flex items-center gap-2 text-neon-green text-sm mt-1">
          <Zap className="w-4 h-4" />
          <span>Experience More</span>
        </div>
      </div>
    </div>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Alex Thompson',
      role: 'Pro Skateboarder',
      text: 'Mountain Dew has been my go-to for years. Nothing beats that kick before a competition.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80',
    },
    {
      name: 'Sarah Chen',
      role: 'Gaming Champion',
      text: 'Every epic gaming session needs Mountain Dew. It keeps me focused and energized.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80',
    },
    {
      name: 'Marcus Williams',
      role: 'Adventure Athlete',
      text: 'From mountain peaks to ocean waves, Mountain Dew fuels every adventure.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&q=80',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="relative py-32 bg-dew-dark overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-green/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-green-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-neon-green font-display text-sm tracking-[0.3em] uppercase">Community</span>
          <h2 className="font-display text-4xl md:text-6xl font-black mt-4 mb-6">
            <span className="shimmer-text">FANS SPEAK</span>
          </h2>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <div className="relative h-80 overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentIndex
                    ? 'opacity-100 translate-x-0'
                    : index < currentIndex
                    ? 'opacity-0 -translate-x-full'
                    : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="glass-card p-8 md:p-12 h-full flex flex-col justify-center text-center">
                  <Quote className="w-12 h-12 text-neon-green/30 mx-auto mb-6" />
                  <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
                    "{testimonial.text}"
                  </p>
                  <div className="flex flex-col items-center">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full border-2 border-neon-green mb-3"
                    />
                    <p className="font-bold text-white">{testimonial.name}</p>
                    <p className="text-sm text-neon-green">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-neon-green shadow-neon' : 'bg-white/20 hover:bg-white/40'
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const quickLinks = [
    'Products',
    'About Us',
    'Careers',
    'Sustainability',
    'Contact',
  ];

  return (
    <footer id="contact" className="relative bg-dew-dark-light pt-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-green/50 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Newsletter */}
        <div className="glass-card p-8 md:p-12 mb-16 text-center">
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-4 shimmer-text">
            STAY IN THE LOOP
          </h3>
          <p className="text-white/70 mb-8 max-w-md mx-auto">
            Get exclusive updates, new flavor drops, and adventure tips straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-dew-dark border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-neon-green transition-colors"
            />
            <button className="btn-primary">
              Subscribe
            </button>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="font-display text-3xl font-black shimmer-text mb-4">
              MOUNTAIN DEW
            </h2>
            <p className="text-white/70 mb-6 max-w-sm">
              Fuel your adventure with the bold taste of Mountain Dew. Live the moment.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-neon-green/20 hover:shadow-neon transition-all duration-300"
                  aria-label={link.label}
                >
                  <link.icon className="w-5 h-5 text-neon-green" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/70 hover:text-neon-green transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3 text-white/70">
              <li>contact@mountaindew.com</li>
              <li>1-800-MTN-DEW</li>
            </ul>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center py-8 border-t border-white/10">
          <p className="font-display text-2xl md:text-3xl font-black shimmer-text">
            DRINK THE DEW. LIVE THE MOMENT.
          </p>
        </div>

        {/* Copyright */}
        <div className="text-center py-6 border-t border-white/10">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} Mountain Dew. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-dew-dark font-body">
      <Navigation />
      <HeroSection />
      <StorySection />
      <FlavorsSection />
      <StatsSection />
      <GallerySection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}

export default App;
