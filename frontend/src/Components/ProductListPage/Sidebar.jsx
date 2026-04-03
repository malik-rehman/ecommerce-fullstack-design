import  { useMemo, useState } from "react";


const Section = ({ title, open, onToggle, children }) => (
  <div className="border-b border-slate-200 py-4">
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between text-left"
    >
      <span className="text-sm font-semibold text-slate-900">{title}</span>
      <span className="text-slate-500">{open ? "▴" : "▾"}</span>
    </button>

    {open && <div className="mt-3">{children}</div>}
  </div>
);

const CheckItem = ({ label, checked, onChange }) => (
  <label className="flex cursor-pointer items-center gap-2 py-1 text-sm text-slate-700">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-200"
    />
    <span>{label}</span>
  </label>
);

const RatingRow = ({ stars, checked, onChange }) => {
  const full = "★".repeat(stars);
  const empty = "★".repeat(5 - stars);
  
  
  return (
    <label className="flex cursor-pointer items-center gap-2 py-1">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-200"
      />
      <span className="text-sm">
        <span className="text-amber-400">{full}</span>
        <span className="text-slate-300">{empty}</span>
        
      </span>
    </label>
  );
};

export default function Sidebar({ onApply }) {
  // open/close sections
  const [open, setOpen] = useState({
    category: true,
    brands: true,
    features: true,
    price: true,
    condition: true,
    ratings: true,
  });

  // filters state
  const [category, setCategory] = useState("Mobile accessory");
  const [brands, setBrands] = useState({
    Samsung: false,
    Apple: false,
    Huawei: false,
    Pocco: false,
    Lenovo: false,
  });
  const [features, setFeatures] = useState({
    Metallic: false,
    "Plastic cover": false,
    "8GB Ram": false,
    "Super power": false,
    "Large Memory": false,
  });

  const [range, setRange] = useState({ min: 0, max: 999999, sliderMin: 0, sliderMax: 999999 });
  const [condition, setCondition] = useState("Any");
  const [ratings, setRatings] = useState({ 5: false, 4: false, 3: false, 2: false });

  const selectedBrands = useMemo(
    () => Object.keys(brands).filter((k) => brands[k]),
    [brands]
  );
  const selectedFeatures = useMemo(
    () => Object.keys(features).filter((k) => features[k]),
    [features]
  );
  const selectedRatings = useMemo(
    () => Object.keys(ratings).filter((k) => ratings[k]).map(Number),
    [ratings]
    
  );
  

  const apply = () => {
    const payload = {
      category,
      brands: selectedBrands,
      features: selectedFeatures,
      price: { min: Number(range.min), max: Number(range.max) },
      condition,
      ratings: selectedRatings,
    };
    if (onApply) onApply(payload);
    console.log("Applied filters:", payload);
  };

  return (
    <aside className="w-full max-w-70 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      {/* Category */}
      <Section
        title="Category"
        open={open.category}
        onToggle={() => 
          setOpen((s) => ({ ...s, category: !s.category }))}
      >
        <div className="space-y-1 text-sm">
          {["Mobile accessory", "Electronics", "Smartphones", "Modern tech"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`block w-full rounded-md px-2 py-1 text-left ${
                category === c ? "bg-blue-50 text-blue-700 font-semibold" : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              {c}
            </button>
          ))}
          <button type="button" className="mt-2 text-sm font-medium text-blue-600 hover:underline">
            See all
          </button>
        </div>
      </Section>

      {/* Brands */}
      <Section
        title="Brands"
        open={open.brands}
        onToggle={() => setOpen((s) => ({ ...s, brands: !s.brands }))}
      >
        {Object.keys(brands).map((b) => (
          <CheckItem
            key={b}
            label={b}
            checked={brands[b]}
            onChange={(val) => setBrands((s) => ({ ...s, [b]: val }))}
            />
        ))}
        <button type="button" className="mt-2 text-sm font-medium text-blue-600 hover:underline">
          See all
        </button>
      </Section>

      {/* Features */}
      <Section
        title="Features"
        open={open.features}
        onToggle={() => setOpen((s) => ({ ...s, features: !s.features }))}
      >
        {Object.keys(features).map((f) => (
          <CheckItem
            key={f}
            label={f}
            checked={features[f]}
            onChange={(val) => setFeatures((s) => ({ ...s, [f]: val }))}
          />
        ))}
        <button type="button" className="mt-2 text-sm font-medium text-blue-600 hover:underline">
          See all
        </button>
      </Section>

      {/* Price range */}
      <Section
        title="Price range"
        open={open.price}
        onToggle={() => setOpen((s) => ({ ...s, price: !s.price }))}
      >
        {/* simple double slider (min/max) */}
        <div className="space-y-3">
          <div className="px-1">
            <input
              type="range"
              min={0}
              max={999999}
              value={range.sliderMin}
              onChange={(e) =>
                setRange((s) => ({
                  ...s,
                  sliderMin: Math.min(Number(e.target.value), s.sliderMax),
                  min: Math.min(Number(e.target.value), s.sliderMax),
                }))
              }
              className="w-full accent-blue-600"
            />
            <input
              type="range"
              min={0}
              max={999999}
              value={range.sliderMax}
              onChange={(e) =>
                setRange((s) => ({
                  ...s,
                  sliderMax: Math.max(Number(e.target.value), s.sliderMin),
                  max: Math.max(Number(e.target.value), s.sliderMin),
                }))
              }
              className="w-full accent-blue-600"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-500">
              <span>Min</span>
              <span>Max</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500">Min</label>
              <input
                value={range.min}
                onChange={(e) =>
                  setRange((s) => ({
                    ...s,
                    min: e.target.value,
                    sliderMin: Math.min(Number(e.target.value || 0), s.sliderMax),
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="0"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Max</label>
              <input
                value={range.max}
                onChange={(e) =>
                  setRange((s) => ({
                    ...s,
                    max: e.target.value,
                    sliderMax: Math.max(Number(e.target.value || 0), s.sliderMin),
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                placeholder="999999"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={apply}
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
          >
            Apply
          </button>
        </div>
      </Section>

      {/* Condition */}
      <Section
        title="Condition"
        open={open.condition}
        onToggle={() => setOpen((s) => ({ ...s, condition: !s.condition }))}
      >
        {["Any", "Refurbished", "Brand new", "Old items"].map((c) => (
          <label key={c} className="flex cursor-pointer items-center gap-2 py-1 text-sm text-slate-700">
            <input
              type="radio"
              name="condition"
              checked={condition === c}
              onChange={() => setCondition(c)}
              className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-200"
            />
            <span>{c}</span>
          </label>
        ))}
      </Section>

      {/* Ratings */}
      <Section
        title="Ratings"
        open={open.ratings}
        onToggle={() => setOpen((s) => ({ ...s, ratings: !s.ratings }))}
      >
        {[5, 4, 3, 2].map((s) => (
          <RatingRow
            key={s}
            stars={s}
            checked={ratings[s]}
            onChange={(val) => setRatings((x) => ({ ...x, [s]: val }))}
          />
        ))}
      </Section>
     
    </aside>
  );
}