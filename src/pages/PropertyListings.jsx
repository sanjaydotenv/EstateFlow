import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router";

import properties from "../data/properties";
import PropertySearch from "../components/property/PropertySearch";
import PropertyGrid from "../components/property/PropertyGrid";

const PropertyListings = () => {
  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    search: "",
    location: searchParams.get("location") || "",
    type: searchParams.get("type") || "",
    price: "",
    beds: "",
  });

  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  const propertiesPerPage = 6;

  // Filtering and sorting
  const filteredProperties = useMemo(() => {
    let result = [...properties];

    const searchText = filters.search.trim().toLowerCase();

    // Search
    if (searchText) {
      result = result.filter((property) => {
        return (
          property.title.toLowerCase().includes(searchText) ||
          property.location.toLowerCase().includes(searchText) ||
          property.city.toLowerCase().includes(searchText)
        );
      });
    }

    // Location
    if (filters.location) {
      result = result.filter(
        (property) => property.city === filters.location
      );
    }

    // Type
    if (filters.type) {
      result = result.filter(
        (property) => property.type === filters.type
      );
    }

    // Price
    if (filters.price === "under-3") {
      result = result.filter(
        (property) => property.price < 3
      );
    }

    if (filters.price === "3-5") {
      result = result.filter(
        (property) =>
          property.price >= 3 && property.price <= 5
      );
    }

    if (filters.price === "above-5") {
      result = result.filter(
        (property) => property.price > 5
      );
    }

    // Bedrooms
    if (filters.beds) {
      result = result.filter(
        (property) => property.beds >= Number(filters.beds)
      );
    }

    // Sorting
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "area-desc") {
      result.sort((a, b) => b.area - a.area);
    }

    if (sortBy === "featured") {
      result.sort(
        (a, b) => Number(b.featured) - Number(a.featured)
      );
    }

    return result;
  }, [filters, sortBy]);

  // Pagination
  const totalPages = Math.ceil(
    filteredProperties.length / propertiesPerPage
  );

  const startIndex = (currentPage - 1) * propertiesPerPage;

  const paginatedProperties = filteredProperties.slice(
    startIndex,
    startIndex + propertiesPerPage
  );

  // Reset pagination when filters change
  const handleFiltersChange = (callback) => {
    setFilters(callback);
    setCurrentPage(1);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen bg-[#F7F5F0]">
      <div className="mx-auto w-full max-w-[1320px] px-4 py-10 md:px-6 lg:px-12 lg:py-14">
        {/* Heading */}
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
            Find Your Place
          </p>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#171717] md:text-4xl">
            Curated Properties
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-[#737373]">
            Browse verified residences selected for architectural
            integrity, natural light, and prime neighborhood access.
          </p>
        </div>

        {/* Search and Filters */}
        <PropertySearch
          filters={filters}
          setFilters={handleFiltersChange}
        />

        {/* Results and Sorting */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm text-[#737373]">
            Showing{" "}
            <span className="font-semibold text-[#171717]">
              {filteredProperties.length === 0
                ? 0
                : startIndex + 1}
              {" - "}
              {Math.min(
                startIndex + propertiesPerPage,
                filteredProperties.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#171717]">
              {filteredProperties.length}
            </span>{" "}
            curated properties
          </p>

          <div className="flex items-center gap-3">
            <label
              htmlFor="sort-by"
              className="whitespace-nowrap text-sm text-[#737373]"
            >
              Sort by
            </label>

            <select
              id="sort-by"
              value={sortBy}
              onChange={handleSortChange}
              className="rounded-lg border border-[#E7E5E0] bg-white px-4 py-2.5 text-sm text-[#171717] outline-none focus:border-[#244D3A]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area-desc">Area: Largest First</option>
            </select>
          </div>
        </div>

        {/* Property Grid */}
        <PropertyGrid properties={paginatedProperties} />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2 border-t border-[#E7E5E0] pt-8">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="rounded-lg border border-[#E7E5E0] bg-white px-4 py-2.5 text-sm transition hover:border-[#244D3A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                aria-current={
                  currentPage === page ? "page" : undefined
                }
                className={`flex h-10 w-10 items-center justify-center rounded-lg border text-sm transition ${
                  currentPage === page
                    ? "border-[#244D3A] bg-[#244D3A] text-white"
                    : "border-[#E7E5E0] bg-white text-[#171717] hover:border-[#244D3A]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              className="rounded-lg border border-[#E7E5E0] bg-white px-4 py-2.5 text-sm transition hover:border-[#244D3A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default PropertyListings;