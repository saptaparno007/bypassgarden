import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import PlantCard from "../components/PlantCard";
import { plants } from "../data/nurseryData";

const filters = [
  { label: "All", value: "all" },
  { label: "Indoor", value: "indoor" },
  { label: "Flowering", value: "flowering" },
  { label: "Outdoor", value: "outdoor" },
  { label: "Pots & Care", value: "pots-care" },
];

export default function Plants() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selected = searchParams.get("category") || "all";
  const [search, setSearch] = useState("");

  const filteredPlants = useMemo(() => plants.filter((plant) => {
    const matchesCategory = selected === "all" || plant.category === selected;
    const matchesSearch = plant.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  }), [selected, search]);

  function chooseCategory(value) {
    const next = new URLSearchParams(searchParams);
    if (value === "all") next.delete("category");
    else next.set("category", value);
    setSearchParams(next, { replace: true });
  }

  return (
    <>
      <PageIntro eyebrow="The nursery collection" title="Find your next favourite." description="A considered selection of leafy friends, flowering colour and useful growing essentials. Ask us what's looking its best today." />
      <section className="page-shell pb-24 md:pb-32">
        <div className="mb-8 flex flex-col gap-5 border-b border-border-soft pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter plants by category">
            {filters.map((filter) => (
              <button key={filter.value} type="button" onClick={() => chooseCategory(filter.value)} className={`relative rounded-full px-4 py-2.5 text-[0.68rem] font-medium transition-colors ${selected === filter.value ? "text-brand-text" : "text-text-muted hover:text-text-heading"}`} role="tab" aria-selected={selected === filter.value}>
                {selected === filter.value && <motion.span layoutId="activeTab" className="absolute inset-0 -z-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative z-10">{filter.label}</span>
              </button>
            ))}
          </div>
          <label className="flex w-full items-center gap-2 border-b border-border-soft pb-2 md:w-56">
            <Search size={16} className="text-accent" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Find a plant..." className="w-full bg-transparent text-xs text-text-main outline-none placeholder:text-text-muted" aria-label="Search plants" />
          </label>
        </div>
        <p className="mb-5 text-[0.65rem] text-text-muted">{filteredPlants.length} {filteredPlants.length === 1 ? "item" : "items"}</p>
        <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-2 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredPlants.map((plant) => (
              <motion.div key={plant.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.25 }}>
                <PlantCard plant={plant} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {filteredPlants.length === 0 && <p className="py-20 text-center text-sm text-text-muted">No plants found. Try a different name or category.</p>}
      </section>
    </>
  );
}
