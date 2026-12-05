import { useState } from "react";

/* =========================================
   ESTATEFLOW - HOMEPAGE
   React + Tailwind CSS v4
========================================= */

const images = [
  // Hero Image
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  // Featured Properties
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  "https://plus.unsplash.com/premium_photo-1661963657305-f52dcaeef418?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  "https://images.unsplash.com/photo-1686056040370-b5e5c06c4273?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  // Property Types
  "https://images.unsplash.com/photo-1612637968894-660373e23b03?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  "https://plus.unsplash.com/premium_photo-1682377521753-58d1fd9fa5ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  "https://plus.unsplash.com/premium_photo-1733760125497-cd51a05afc6c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  "https://plus.unsplash.com/premium_photo-1661913412680-c274b6fea096?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

  // Featured Location
  "https://plus.unsplash.com/premium_photo-1742457696180-9c034d5eef80?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
];

/* =========================================
   PROPERTY DATA
========================================= */

const properties = [
  {
    id: "villa-bhopal",
    type: "Villa",
    title: "Contemporary Villa",
    location: "Arera Colony, Bhopal",
    price: "₹3.85 Cr",
    beds: 4,
    baths: 4,
    area: "4,200",
    image: images[1],
  },
  {
    id: "residence-indore",
    type: "Independent House",
    title: "Modern Family Residence",
    location: "Vijay Nagar, Indore",
    price: "₹2.45 Cr",
    beds: 4,
    baths: 3,
    area: "3,450",
    image: images[2],
  },
  {
    id: "apartment-pune",
    type: "Apartment",
    title: "Luxury Apartment",
    location: "Koregaon Park, Pune",
    price: "₹2.90 Cr",
    beds: 3,
    baths: 3,
    area: "2,680",
    image: images[3],
  },
];

const propertyTypes = [
  {
    title: "Apartments",
    count: "14 Residences",
    type: "apartments",
    image: images[4],
  },
  {
    title: "Villas",
    count: "9 Residences",
    type: "villas",
    image: images[5],
  },
  {
    title: "Independent Houses",
    count: "11 Residences",
    type: "independent-houses",
    image: images[6],
  },
  {
    title: "Penthouses",
    count: "6 Residences",
    type: "penthouses",
    image: images[7],
  },
];

/* =========================================
   REUSABLE ICON COMPONENT
========================================= */

function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const icons = {
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 5 5" />
      </>
    ),

    heart: (
      <path d="M20.8 8.8c0 5.1-8.8 10-8.8 10s-8.8-4.9-8.8-10A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 8.8 2.3Z" />
    ),

    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),

    bed: (
      <>
        <path d="M3 18V5" />
        <path d="M3 14h18v4" />
        <path d="M21 18V9a2 2 0 0 0-2-2h-7v7" />
        <path d="M3 10h9" />
      </>
    ),

    bath: (
      <>
        <path d="M3 11h18v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" />
        <path d="M7 11V5a2 2 0 0 1 4 0" />
        <path d="M7 19v2M17 19v2" />
      </>
    ),

    area: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <path d="M7 3v4M11 3v2M15 3v4M19 3v2M3 7h4M3 11h2M3 15h4M3 19h2" />
      </>
    ),

    verified: (
      <>
        <path d="M12 3 14.5 5l3.2.3.3 3.2 2 2.5-2 2.5-.3 3.2-3.2.3L12 19l-2.5-2-3.2-.3-.3-3.2-2-2.5 2-2.5.3-3.2 3.2-.3z" />
        <path d="m8.5 11.5 2.2 2.2 4.8-4.8" />
      </>
    ),

    document: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h8" />
      </>
    ),

    handshake: (
      <>
        <path d="m3 12 4-4 4 2 3-2 7 4-4 5-4-2-3 1-7-4Z" />
        <path d="m7 8 3-3 5 2 2 2M10 10l4 4M7 13l3 3" />
      </>
    ),

    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),

    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
  };

  return (
    <svg {...common} aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

/* =========================================
   CONTAINER
========================================= */

function Container({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1320px] px-4 md:px-6 lg:px-12 ${className}`}
    >
      {children}
    </div>
  );
}

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({ title, description, action }) {
  return (
    <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-xl">
        <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-4xl">
          {title}
        </h2>

        {description && (
          <p className="mt-3 text-base leading-7 text-text-secondary">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}

/* =========================================
   NAVBAR
========================================= */

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Buy", href: "/properties" },
    { label: "Rent", href: "/properties?intent=rent" },
    { label: "New Developments", href: "/properties?type=new" },
    { label: "About Us", href: "#why-estateflow" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <Container className="flex h-20 items-center justify-between gap-4">
        {/* Logo */}
        <a href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded border-2 border-primary text-primary">
            <svg
              viewBox="0 0 28 28"
              width="24"
              height="24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 22V11L14 5L23 11V22M11 22V15H17V22"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className="font-display text-xl font-semibold tracking-tight text-text-primary">
            EstateFlow
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                index === 0 ? "text-text-primary" : "text-text-secondary"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-6 lg:flex">
          <a
            href="/contact"
            className="text-sm font-medium text-text-secondary transition-colors hover:text-primary"
          >
            Contact
          </a>

          <a
            href="/contact?intent=list-property"
            className="rounded border border-border bg-white px-5 py-2.5 text-sm font-medium text-text-primary transition hover:border-primary hover:bg-surface-container"
          >
            List Your Property
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded border border-border bg-white text-text-primary lg:hidden"
        >
          <Icon name={menuOpen ? "close" : "menu"} size={22} />
        </button>
      </Container>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-border bg-white px-4 py-5 lg:hidden">
          <nav className="mx-auto flex max-w-[1320px] flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 text-sm font-medium text-text-primary"
              >
                {link.label}
              </a>
            ))}

            <a
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="py-1 text-sm font-medium text-text-secondary"
            >
              Contact
            </a>

            <a
              href="/contact?intent=list-property"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded bg-primary px-5 py-3 text-center text-sm font-medium text-white"
            >
              List Your Property
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* =========================================
   PROPERTY SEARCH
========================================= */

function PropertySearch() {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  const selectClass =
    "mt-2 w-full rounded border border-border bg-surface px-3.5 py-3 text-sm text-text-primary outline-none transition focus:border-primary focus:ring-1 focus:ring-primary";

  function handleSearch(event) {
    event.preventDefault();

    const params = new URLSearchParams();

    if (location) params.set("location", location);
    if (type) params.set("type", type);
    if (price) params.set("price", price);

    window.location.href = `/properties?${params.toString()}`;
  }

  return (
    <form
      onSubmit={handleSearch}
      className="relative z-10 mx-2 -mt-8 rounded-lg border border-border bg-white p-4 shadow-md md:mx-6 md:-mt-10 md:p-5 lg:mx-10"
    >
      <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-2 lg:grid-cols-12">
        {/* Location */}
        <label className="flex flex-col lg:col-span-3">
          <span className="text-xs font-medium text-text-secondary">
            Location
          </span>

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={selectClass}
          >
            <option value="">All Cities</option>
            <option value="bhopal">Bhopal</option>
            <option value="indore">Indore</option>
            <option value="pune">Pune</option>
            <option value="mumbai">Mumbai</option>
            <option value="bangalore">Bangalore</option>
          </select>
        </label>

        {/* Property Type */}
        <label className="flex flex-col lg:col-span-3">
          <span className="text-xs font-medium text-text-secondary">
            Property Type
          </span>

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={selectClass}
          >
            <option value="">All Property Types</option>
            <option value="apartments">Apartments</option>
            <option value="villas">Villas</option>
            <option value="independent-houses">Independent Houses</option>
            <option value="penthouses">Penthouses</option>
          </select>
        </label>

        {/* Price */}
        <label className="flex flex-col lg:col-span-3">
          <span className="text-xs font-medium text-text-secondary">
            Price Range
          </span>

          <select
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={selectClass}
          >
            <option value="">Any Price</option>
            <option value="1-2.5">₹1 Cr – ₹2.5 Cr</option>
            <option value="2.5-5">₹2.5 Cr – ₹5 Cr</option>
            <option value="5+">₹5 Cr+</option>
          </select>
        </label>

        {/* Search Button */}
        <div className="lg:col-span-3">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            <Icon name="search" size={18} />
            Search Properties
          </button>
        </div>
      </div>
    </form>
  );
}

/* =========================================
   HERO SECTION
========================================= */

function HeroSection() {
  return (
    <section className="pb-12 pt-6 md:pb-16 md:pt-10 lg:pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-lg border border-border">
          <img
            src={images[0]}
            alt="Contemporary architectural villa"
            className="h-[460px] w-full object-cover md:h-[540px] lg:h-[600px]"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />

          {/* Hero Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-14">
            <div className="mb-6 max-w-2xl md:mb-10">
              <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                Find a Place That Feels Like Home.
              </h1>

              <p className="mt-4 max-w-xl text-base leading-7 text-white/90 md:text-lg">
                Discover thoughtfully selected properties designed around the
                way you want to live.
              </p>
            </div>
          </div>
        </div>

        <PropertySearch />
      </Container>
    </section>
  );
}

/* =========================================
   PROPERTY CARD
========================================= */

function PropertyCard({ property }) {
  const [favorite, setFavorite] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-white transition-colors hover:border-text-secondary">
      {/* Property Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-container">
        <a href={`/properties/${property.id}`} className="block h-full w-full">
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </a>

        {/* Property Type */}
        <span className="absolute left-3 top-3 rounded border border-border bg-white px-2.5 py-1 text-xs font-medium text-text-primary">
          {property.type}
        </span>

        {/* Favorite Button */}
        <button
          type="button"
          aria-label={favorite ? "Remove favorite" : "Add favorite"}
          aria-pressed={favorite}
          onClick={() => setFavorite(!favorite)}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white/95 transition hover:bg-surface-container ${
            favorite ? "text-primary" : "text-text-primary"
          }`}
        >
          <Icon name="heart" size={18} />
        </button>
      </div>

      {/* Property Details */}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-lg font-semibold text-text-primary">
            <a
              href={`/properties/${property.id}`}
              className="transition-colors hover:text-primary"
            >
              {property.title}
            </a>
          </h3>

          <p className="text-sm text-text-secondary">{property.location}</p>

          <p className="mt-2 text-lg font-semibold text-primary">
            {property.price}
          </p>
        </div>

        {/* Property Features */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-text-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="bed" size={16} />
            {property.beds} Beds
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Icon name="bath" size={16} />
            {property.baths} Baths
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Icon name="area" size={16} />
            {property.area} sq ft
          </span>
        </div>

        {/* View Property */}
        <a
          href={`/properties/${property.id}`}
          className="mt-5 inline-flex items-center justify-center rounded border border-border bg-surface px-4 py-2.5 text-sm font-medium text-text-primary transition hover:border-primary hover:text-primary"
        >
          View Property
        </a>
      </div>
    </article>
  );
}

/* =========================================
   FEATURED PROPERTIES
========================================= */

function FeaturedProperties() {
  return (
    <section className="border-t border-border py-14 md:py-20">
      <Container>
        <SectionHeading
          title="Exceptional Properties"
          description="Explore a collection of homes selected for their design, location, and lifestyle."
          action={
            <a
              href="/properties"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary transition hover:underline md:self-auto"
            >
              View All Listings
              <Icon name="arrow" size={18} />
            </a>
          }
        />

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* =========================================
   PROPERTY TYPES
========================================= */

function PropertyTypes() {
  return (
    <section className="border-t border-border py-14 md:py-20">
      <Container>
        <SectionHeading
          title="Explore By Property Type"
          description="Architectural typologies curated for every stage of life."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {propertyTypes.map((item) => (
            <a
              key={item.type}
              href={`/properties?type=${item.type}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-lg border border-border"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-white/80">{item.count}</p>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* =========================================
   WHY ESTATEFLOW
========================================= */

function WhyEstateFlow() {
  const benefits = [
    {
      icon: "verified",
      title: "Carefully Selected Properties",
      description:
        "Every residence is evaluated for build quality, natural light, and neighborhood longevity before joining our portfolio.",
    },
    {
      icon: "document",
      title: "Transparent Property Information",
      description:
        "Clear area figures, verified documentation, and realistic market valuations with no hidden surprises.",
    },
    {
      icon: "handshake",
      title: "Personalized Property Assistance",
      description:
        "A dedicated advisor guides you from private viewings through due diligence and final handover.",
    },
  ];

  return (
    <section
      id="why-estateflow"
      className="border-y border-border bg-white py-14 md:py-20"
    >
      <Container>
        <div className="mb-12 max-w-xl">
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-4xl">
            Real Estate, Made More Personal.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {benefits.map((item) => (
            <div key={item.title} className="flex flex-col gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded bg-primary-container text-primary">
                <Icon name={item.icon} size={21} />
              </div>

              <h3 className="font-display text-lg font-semibold text-text-primary">
                {item.title}
              </h3>

              <p className="text-sm leading-6 text-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* =========================================
   FEATURED LOCATION
========================================= */

function FeaturedLocation() {
  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Location Image */}
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden rounded-lg border border-border">
              <img
                src={images[8]}
                alt="Tree-lined residential neighborhood"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Location Details */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Featured Neighborhood
            </span>

            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-text-primary md:text-4xl">
              Koregaon Park, Pune
            </h2>

            <p className="text-base leading-7 text-text-secondary">
              Defined by tree-lined avenues, walkable lanes, and low-density
              architectural residences, Koregaon Park remains one of western
              India’s most desirable residential neighborhoods.
            </p>

            <div className="flex items-center justify-between border-y border-border py-4">
              <span className="text-sm text-text-secondary">
                Available Inventory
              </span>

              <span className="text-sm font-semibold text-text-primary">
                18 Curated Properties
              </span>
            </div>

            <a
              href="/properties?location=pune"
              className="inline-flex w-fit items-center gap-2 rounded border border-border bg-white px-6 py-3 text-sm font-semibold text-text-primary transition hover:border-primary hover:text-primary"
            >
              Explore Location
              <Icon name="arrow" size={18} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* =========================================
   INQUIRY CTA
========================================= */

function InquiryCTA() {
  return (
    <section className="pb-16 md:pb-24">
      <Container>
        <div className="flex flex-col gap-8 rounded-lg bg-primary p-8 text-white md:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-16">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
              Your Next Chapter Starts Here.
            </h2>

            <p className="mt-4 text-base leading-7 text-white/85 md:text-lg">
              Let us help you find a property that fits your lifestyle.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="/contact"
              className="inline-flex items-center justify-center whitespace-nowrap rounded bg-white px-6 py-3.5 text-sm font-semibold text-text-primary transition hover:bg-surface"
            >
              Talk to a Property Expert
            </a>

            <a
              href="/properties"
              className="inline-flex items-center justify-center whitespace-nowrap rounded border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore Properties
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* =========================================
   FOOTER
========================================= */

function Footer() {
  const footerGroups = [
    {
      title: "Properties",
      links: [
        "Buy Properties",
        "Rent Homes",
        "New Developments",
        "Featured Locations",
      ],
    },
    {
      title: "Company",
      links: ["About Us", "Advisory Team", "List Your Property", "Contact"],
    },
  ];

  return (
    <footer className="border-t border-border bg-white">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-border pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <a
              href="/"
              className="w-fit font-display text-xl font-semibold text-text-primary"
            >
              EstateFlow
            </a>

            <p className="max-w-xs text-sm leading-6 text-text-secondary">
              Architectural residential advisory connecting discerning buyers
              with thoughtfully designed homes across India’s most livable
              neighborhoods.
            </p>
          </div>

          {/* Footer Groups */}
          {footerGroups.map((group, index) => (
            <div
              key={group.title}
              className={`flex flex-col gap-3 ${
                index === 0 ? "lg:col-span-2" : "lg:col-span-3"
              }`}
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
                {group.title}
              </h3>

              <ul className="flex flex-col gap-2.5 text-sm text-text-secondary">
                {group.links.map((link) => (
                  <li key={link}>
                    <a
                      href={
                        link.includes("Contact") || link.includes("List")
                          ? "/contact"
                          : "/properties"
                      }
                      className="transition hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="flex flex-col gap-3 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Contact
            </h3>

            <ul className="flex flex-col gap-2.5 text-sm text-text-secondary">
              <li>+91 20 4852 1900</li>
              <li>advisory@estateflow.in</li>
              <li>Lane 7, Koregaon Park, Pune 411001</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-4 pt-8 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 EstateFlow Advisory Pvt. Ltd. All rights reserved.</p>

          <div className="flex gap-6">
            <a href="/privacy" className="transition hover:text-text-primary">
              Privacy Policy
            </a>

            <a href="/terms" className="transition hover:text-text-primary">
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

/* =========================================
   HOME PAGE
========================================= */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-text-primary">
      <main>
        <HeroSection />

        <FeaturedProperties />

        <PropertyTypes />

        <WhyEstateFlow />

        <FeaturedLocation />

        <InquiryCTA />

        <Footer />
      </main>
    </div>
  );
}
