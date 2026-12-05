import React from "react";

const PropertySearch = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const labelClass =
    "mb-2 block text-xs font-medium uppercase tracking-wide text-[#737373]";

  const inputClass =
    "w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-3 py-3 text-sm text-[#171717] outline-none transition focus:border-[#244D3A] focus:ring-1 focus:ring-[#244D3A]";

  return (
    <section className="mb-8 rounded-xl border border-[#E7E5E0] bg-white p-4 md:p-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
        {/* Search */}
        <div>
          <label className={labelClass}>Search</label>

          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-lg text-[#737373]">
              search
            </span>

            <input
              type="search"
              name="search"
              value={filters.search}
              onChange={handleChange}
              placeholder="Search properties..."
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {/* Location */}
        <div>
          <label className={labelClass}>Location</label>

          <select
            name="location"
            value={filters.location}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">All Cities</option>
            <option value="bhopal">Bhopal</option>
            <option value="indore">Indore</option>
            <option value="pune">Pune</option>
            <option value="udaipur">Udaipur</option>
            <option value="mumbai">Mumbai</option>
            <option value="bangalore">Bangalore</option>
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label className={labelClass}>Property Type</label>

          <select
            name="type"
            value={filters.type}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">All Types</option>
            <option value="villa">Villa</option>
            <option value="apartment">Apartment</option>
            <option value="house">Independent House</option>
            <option value="penthouse">Penthouse</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className={labelClass}>Price Range</label>

          <select
            name="price"
            value={filters.price}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Any Price</option>
            <option value="under-3">Under ₹3 Cr</option>
            <option value="3-5">₹3 Cr – ₹5 Cr</option>
            <option value="above-5">₹5 Cr+</option>
          </select>
        </div>

        {/* Bedrooms */}
        <div>
          <label className={labelClass}>Bedrooms</label>

          <select
            name="beds"
            value={filters.beds}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Any Beds</option>
            <option value="3">3+ Beds</option>
            <option value="4">4+ Beds</option>
          </select>
        </div>
      </div>
    </section>
  );
};

export default PropertySearch;