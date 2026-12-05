import React from "react";
import { Link, useParams } from "react-router";
import properties from "../data/properties";

const PropertyDetails = () => {
  const { id } = useParams();

  const property = properties.find((item) => item.id === id);

  if (!property) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#F7F5F0] px-4">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-[#244D3A]">
            home_work
          </span>

          <h1 className="mt-5 font-display text-3xl font-semibold text-[#171717]">
            Property Not Found
          </h1>

          <p className="mt-3 text-[#737373]">
            The property you're looking for doesn't exist.
          </p>

          <Link
            to="/properties"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#244D3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#193829]"
          >
            <span className="material-symbols-outlined text-lg">
              arrow_back
            </span>
            Back to Properties
          </Link>
        </div>
      </main>
    );
  }

  const galleryImages = [
    property.image,
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop",
  ];

  const amenities = [
    { icon: "pool", label: "Swimming Pool" },
    { icon: "fitness_center", label: "Fitness Center" },
    { icon: "local_parking", label: "Private Parking" },
    { icon: "security", label: "24/7 Security" },
    { icon: "yard", label: "Private Garden" },
    { icon: "wifi", label: "High-Speed Internet" },
    { icon: "ac_unit", label: "Central Air Conditioning" },
    { icon: "elevator", label: "Elevator Access" },
  ];

  const specifications = [
    {
      label: "Property Type",
      value: property.typeLabel,
      icon: "home",
    },
    {
      label: "Bedrooms",
      value: `${property.beds} Bedrooms`,
      icon: "bed",
    },
    {
      label: "Bathrooms",
      value: `${property.baths} Bathrooms`,
      icon: "bathtub",
    },
    {
      label: "Built-up Area",
      value: `${property.area.toLocaleString("en-IN")} sq ft`,
      icon: "square_foot",
    },
    {
      label: "Property Status",
      value: "Ready to Move",
      icon: "verified",
    },
    {
      label: "Ownership",
      value: "Freehold",
      icon: "description",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#171717]">
      {/* Main Container */}
      <div className="mx-auto max-w-[1320px] px-4 py-8 md:px-6 lg:px-12 lg:py-12">
        {/* Breadcrumb */}
        <div className="mb-7 flex flex-wrap items-center gap-2 text-sm text-[#737373]">
          <Link to="/" className="transition hover:text-[#244D3A]">
            Home
          </Link>

          <span className="material-symbols-outlined text-base">
            chevron_right
          </span>

          <Link to="/properties" className="transition hover:text-[#244D3A]">
            Properties
          </Link>

          <span className="material-symbols-outlined text-base">
            chevron_right
          </span>

          <span className="font-medium text-[#171717]">{property.title}</span>
        </div>

        {/* Property Heading */}
        <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-[#244D3A]/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#244D3A]">
                {property.typeLabel}
              </span>

              <span className="flex items-center gap-1 text-xs font-medium text-[#737373]">
                <span className="material-symbols-outlined text-base text-[#244D3A]">
                  verified
                </span>
                Verified Property
              </span>
            </div>

            <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
              {property.title}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm text-[#737373] md:text-base">
              <span className="material-symbols-outlined text-xl text-[#244D3A]">
                location_on
              </span>
              {property.location}
            </p>
          </div>

          <div className="md:text-right">
            <p className="text-sm text-[#737373]">Asking Price</p>

            <p className="mt-1 font-display text-3xl font-semibold text-[#244D3A] md:text-4xl">
              {property.priceLabel}
            </p>

            <p className="mt-1 text-sm text-[#737373]">
              ₹
              {Math.round(
                (property.price * 10000000) / property.area,
              ).toLocaleString("en-IN")}{" "}
              per sq ft
            </p>
          </div>
        </div>

        {/* Image Gallery */}
        <section className="mb-10">
          <div className="grid h-[350px] grid-cols-1 gap-3 overflow-hidden rounded-2xl md:h-[480px] md:grid-cols-4">
            {/* Main Image */}
            <div className="relative h-full overflow-hidden md:col-span-2 md:row-span-2">
              <img
                src={galleryImages[0]}
                alt={property.title}
                className="h-full w-full object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              <span className="absolute bottom-5 left-5 rounded-md bg-white/95 px-3 py-2 text-xs font-semibold text-[#171717]">
                Featured Residence
              </span>
            </div>

            {/* Secondary Images */}
            {galleryImages.slice(1).map((image, index) => (
              <div
                key={index}
                className="hidden h-full overflow-hidden md:block"
              >
                <img
                  src={image}
                  alt={`${property.title} view ${index + 2}`}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between">
            <p className="text-xs text-[#737373]">
              Property ID: EST-{property.id.toUpperCase()}
            </p>

            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-[#E7E5E0] bg-white px-4 py-2.5 text-sm font-medium transition hover:border-[#244D3A] hover:text-[#244D3A]"
            >
              <span className="material-symbols-outlined text-lg">
                photo_library
              </span>
              View all photos
            </button>
          </div>
        </section>

        {/* Main Content + Sidebar */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
          {/* Left Content */}
          <div className="space-y-10 lg:col-span-2">
            {/* Quick Specifications */}
            <section className="grid grid-cols-2 gap-4 rounded-xl border border-[#E7E5E0] bg-white p-5 sm:grid-cols-4 md:p-7">
              <div className="border-r border-[#E7E5E0] pr-3">
                <span className="material-symbols-outlined text-2xl text-[#244D3A]">
                  bed
                </span>

                <p className="mt-2 text-xl font-semibold">{property.beds}</p>

                <p className="mt-1 text-xs text-[#737373]">Bedrooms</p>
              </div>

              <div className="border-r border-[#E7E5E0] pr-3">
                <span className="material-symbols-outlined text-2xl text-[#244D3A]">
                  bathtub
                </span>

                <p className="mt-2 text-xl font-semibold">{property.baths}</p>

                <p className="mt-1 text-xs text-[#737373]">Bathrooms</p>
              </div>

              <div className="border-r border-[#E7E5E0] pr-3">
                <span className="material-symbols-outlined text-2xl text-[#244D3A]">
                  square_foot
                </span>

                <p className="mt-2 text-xl font-semibold">
                  {property.area.toLocaleString("en-IN")}
                </p>

                <p className="mt-1 text-xs text-[#737373]">Sq. Ft.</p>
              </div>

              <div>
                <span className="material-symbols-outlined text-2xl text-[#244D3A]">
                  calendar_month
                </span>

                <p className="mt-2 text-xl font-semibold">2024</p>

                <p className="mt-1 text-xs text-[#737373]">Year Built</p>
              </div>
            </section>

            {/* Description */}
            <section>
              <div className="mb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
                  The Residence
                </p>

                <h2 className="font-display text-2xl font-semibold md:text-3xl">
                  Property Overview
                </h2>
              </div>

              <p className="text-sm leading-8 text-[#737373] md:text-base">
                Discover a thoughtfully designed residence that combines
                contemporary architecture with timeless elegance. This
                exceptional property offers generous living spaces, carefully
                selected finishes, and a seamless connection between indoor and
                outdoor environments.
              </p>

              <p className="mt-4 text-sm leading-8 text-[#737373] md:text-base">
                Located in one of the most desirable neighborhoods, the
                residence provides convenient access to everyday essentials
                while maintaining a sense of privacy and tranquility. Every
                detail has been considered to create a comfortable and refined
                living experience.
              </p>
            </section>

            {/* Property Specifications */}
            <section>
              <div className="mb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
                  Property Information
                </p>

                <h2 className="font-display text-2xl font-semibold md:text-3xl">
                  Property Details
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                {specifications.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 border-b border-[#E7E5E0] py-4"
                  >
                    <span className="flex items-center gap-2 text-sm text-[#737373]">
                      <span className="material-symbols-outlined text-lg text-[#244D3A]">
                        {item.icon}
                      </span>
                      {item.label}
                    </span>

                    <span className="text-right text-sm font-medium">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Amenities */}
            <section>
              <div className="mb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
                  Comfort & Lifestyle
                </p>

                <h2 className="font-display text-2xl font-semibold md:text-3xl">
                  Amenities
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {amenities.map((amenity) => (
                  <div
                    key={amenity.label}
                    className="flex items-center gap-3 rounded-lg border border-[#E7E5E0] bg-white p-4"
                  >
                    <span className="material-symbols-outlined text-xl text-[#244D3A]">
                      {amenity.icon}
                    </span>

                    <span className="text-xs font-medium text-[#171717] md:text-sm">
                      {amenity.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Location */}
            <section>
              <div className="mb-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
                  Neighborhood
                </p>

                <h2 className="font-display text-2xl font-semibold md:text-3xl">
                  Location
                </h2>
              </div>

              <div className="relative flex h-[280px] items-center justify-center overflow-hidden rounded-xl border border-[#E7E5E0] bg-[#E9E6DE]">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute left-0 top-1/4 h-3 w-full rotate-12 bg-white" />
                  <div className="absolute left-0 top-2/3 h-4 w-full -rotate-12 bg-white" />
                  <div className="absolute left-1/4 top-0 h-full w-3 rotate-12 bg-white" />
                  <div className="absolute right-1/4 top-0 h-full w-4 -rotate-12 bg-white" />
                </div>

                <div className="relative z-10 flex flex-col items-center">
                  <span className="material-symbols-outlined text-5xl text-[#244D3A]">
                    location_on
                  </span>

                  <div className="mt-3 rounded-lg bg-white px-5 py-3 text-center shadow-lg">
                    <p className="text-sm font-semibold">{property.location}</p>

                    <p className="mt-1 text-xs text-[#737373]">
                      Prime Residential Location
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-4 flex items-center gap-2 text-sm text-[#737373]">
                <span className="material-symbols-outlined text-lg text-[#244D3A]">
                  location_on
                </span>
                {property.location}
              </p>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 space-y-5">
              {/* Contact Agent */}
              <div className="rounded-xl border border-[#E7E5E0] bg-white p-6 md:p-7">
                <div className="mb-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
                    Interested?
                  </p>

                  <h2 className="font-display text-2xl font-semibold">
                    Schedule a Visit
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#737373]">
                    Get in touch with our property specialist to arrange a
                    private viewing.
                  </p>
                </div>

                {/* Agent */}
                <div className="mb-6 flex items-center gap-4 border-b border-[#E7E5E0] pb-6">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop"
                    alt="Property consultant"
                    className="h-14 w-14 rounded-full object-cover"
                  />

                  <div>
                    <p className="font-semibold">Arjun Mehta</p>

                    <p className="mt-1 text-xs text-[#737373]">
                      Senior Property Consultant
                    </p>

                    <div className="mt-1 flex items-center gap-1 text-xs text-[#244D3A]">
                      <span className="material-symbols-outlined text-sm">
                        verified
                      </span>
                      EstateFlow Specialist
                    </div>
                  </div>
                </div>

                {/* Contact Form UI */}
                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="space-y-4"
                >
                  <div>
                    <label
                      htmlFor="visitor-name"
                      className="mb-2 block text-xs font-medium text-[#737373]"
                    >
                      Full Name
                    </label>

                    <input
                      id="visitor-name"
                      type="text"
                      placeholder="Enter your name"
                      className="w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3 text-sm outline-none transition focus:border-[#244D3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="visitor-email"
                      className="mb-2 block text-xs font-medium text-[#737373]"
                    >
                      Email Address
                    </label>

                    <input
                      id="visitor-email"
                      type="email"
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3 text-sm outline-none transition focus:border-[#244D3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="visitor-phone"
                      className="mb-2 block text-xs font-medium text-[#737373]"
                    >
                      Phone Number
                    </label>

                    <input
                      id="visitor-phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3 text-sm outline-none transition focus:border-[#244D3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="visitor-message"
                      className="mb-2 block text-xs font-medium text-[#737373]"
                    >
                      Message
                    </label>

                    <textarea
                      id="visitor-message"
                      rows="3"
                      defaultValue={`I'm interested in ${property.title}.`}
                      className="w-full resize-none rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3 text-sm outline-none transition focus:border-[#244D3A]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#244D3A] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#193829]"
                  >
                    Request a Viewing
                    <span className="material-symbols-outlined text-lg">
                      arrow_forward
                    </span>
                  </button>
                </form>

                <p className="mt-4 text-center text-xs leading-5 text-[#737373]">
                  Your information will be used only for property inquiries.
                </p>
              </div>

              {/* Contact Options */}
              <div className="rounded-xl border border-[#E7E5E0] bg-white p-5">
                <p className="mb-4 text-sm font-semibold">
                  Need immediate assistance?
                </p>

                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 rounded-lg border border-[#E7E5E0] px-4 py-3 text-sm font-medium transition hover:border-[#244D3A] hover:text-[#244D3A]"
                >
                  <span className="material-symbols-outlined text-xl">
                    call
                  </span>
                  Call Property Specialist
                </a>

                <a
                  href="mailto:hello@estateflow.com"
                  className="mt-3 flex items-center gap-3 rounded-lg border border-[#E7E5E0] px-4 py-3 text-sm font-medium transition hover:border-[#244D3A] hover:text-[#244D3A]"
                >
                  <span className="material-symbols-outlined text-xl">
                    mail
                  </span>
                  Email Us
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Back to Listings */}
        <div className="mt-16 border-t border-[#E7E5E0] pt-8">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#244D3A] transition hover:gap-3"
          >
            <span className="material-symbols-outlined text-lg">
              arrow_back
            </span>
            Back to All Properties
          </Link>
        </div>
      </div>
    </main>
  );
};

export default PropertyDetails;
