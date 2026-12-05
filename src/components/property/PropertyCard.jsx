import React, { useState } from "react";
import { Link } from "react-router";

const PropertyCard = ({ property }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E7E5E0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#244D3A]/40 hover:shadow-xl">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EBE8E1]">
        <Link to={`/properties/${property.id}`}>
          <img
            src={property.image}
            alt={property.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Type Badge */}
        <span className="absolute left-4 top-4 rounded-md border border-[#E7E5E0] bg-white px-3 py-1.5 text-xs font-medium text-[#171717]">
          {property.typeLabel}
        </span>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => setIsFavorite((prev) => !prev)}
          aria-label="Toggle favorite"
          aria-pressed={isFavorite}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E5E0] bg-white transition ${
            isFavorite
              ? "text-red-500"
              : "text-[#171717] hover:text-red-500"
          }`}
        >
          <span
            className="material-symbols-outlined"
            style={{
              fontVariationSettings: isFavorite
                ? "'FILL' 1"
                : "'FILL' 0",
            }}
          >
            favorite
          </span>
        </button>
      </div>

      {/* Property Content */}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <Link to={`/properties/${property.id}`}>
              <h2 className="font-display text-lg font-semibold leading-snug text-[#171717] transition-colors group-hover:text-[#244D3A]">
                {property.title}
              </h2>
            </Link>

            <p className="mt-1 flex items-center gap-1 text-sm text-[#737373]">
              <span className="material-symbols-outlined text-base">
                location_on
              </span>
              {property.location}
            </p>
          </div>

          <span className="whitespace-nowrap text-base font-semibold text-[#244D3A]">
            {property.priceLabel}
          </span>
        </div>

        {/* Details */}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E7E5E0] pt-4 text-sm text-[#737373]">
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-lg">
              bed
            </span>
            {property.beds} Beds
          </span>

          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-lg">
              bathtub
            </span>
            {property.baths} Baths
          </span>

          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-lg">
              square_foot
            </span>
            {property.area.toLocaleString("en-IN")} sq ft
          </span>
        </div>
      </div>

      {/* View Property */}
      <div className="px-5 pb-5 md:px-6 md:pb-6">
        <Link
          to={`/properties/${property.id}`}
          className="flex w-full items-center justify-center rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3 text-sm font-semibold text-[#171717] transition hover:border-[#244D3A] hover:bg-[#244D3A] hover:text-white"
        >
          View Property

          <span className="material-symbols-outlined ml-2 text-lg">
            arrow_forward
          </span>
        </Link>
      </div>
    </article>
  );
};

export default PropertyCard;