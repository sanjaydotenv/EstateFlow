import React from "react";
import PropertyCard from "./PropertyCard";

const PropertyGrid = ({ properties }) => {
  if (properties.length === 0) {
    return (
      <div className="rounded-xl border border-[#E7E5E0] bg-white py-20 text-center">
        <span className="material-symbols-outlined mb-4 text-5xl text-[#737373]">
          search_off
        </span>

        <h3 className="text-xl font-semibold text-[#171717]">
          No properties found
        </h3>

        <p className="mt-2 text-sm text-[#737373]">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
        />
      ))}
    </div>
  );
};

export default PropertyGrid;