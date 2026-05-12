"use client";

import { useState, useEffect } from "react";
import { Bundle, getBundlesByCategory, CategoryGroup } from "@/lib/bundles";
import BundleCard from "./BundleCard";

interface BundleGridProps {
  selectedBundle: Bundle | null;
  onSelect: (bundle: Bundle) => void;
}

export default function BundleGrid({ selectedBundle, onSelect }: BundleGridProps) {
  const [categories, setCategories] = useState<CategoryGroup[]>([]);

  useEffect(() => {
    setCategories(getBundlesByCategory());
  }, []);

  return (
    <div id="bundles" className="space-y-6">
      {categories.map((group) => (
        <div key={group.name}>
          <h3 className="text-sm font-semibold text-neon-accent uppercase tracking-wider mb-3">
            {group.name}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {group.bundles.map((bundle) => (
              <BundleCard
                key={bundle.id}
                bundle={bundle}
                isSelected={selectedBundle?.id === bundle.id}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
