"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mukta, Lato } from "next/font/google";
import LfsLogo from "@/components/lfs/LfsLogo";

const mukta = Mukta({ subsets: ["latin"], weight: ["600", "700", "800"] });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"] });

type PropertyKey = "house" | "flat" | "newbuild" | "office" | "warehouse";
type SystemKey = "unsure" | "domestic" | "commercial" | "mist";
type TimelineKey = "urgent" | "planning" | "research";

const PROPERTY: Record<
  PropertyKey,
  {
    label: string;
    standard: string;
    rate: number;
    min: number;
    max: number;
    def: number;
    defFloors: number;
    maxFloors: number;
    minCost: number;
  }
> = {
  house: { label: "House", standard: "BS 9251 domestic system", rate: 28, min: 40, max: 400, def: 120, defFloors: 2, maxFloors: 4, minCost: 3500 },
  flat: { label: "Flat / HMO", standard: "BS 9251 domestic system", rate: 34, min: 30, max: 300, def: 70, defFloors: 1, maxFloors: 6, minCost: 3200 },
  newbuild: { label: "New build", standard: "BS 9251 / NHBC spec", rate: 20, min: 200, max: 6000, def: 1200, defFloors: 3, maxFloors: 12, minCost: 9000 },
  office: { label: "Office / Retail", standard: "BS EN 12845 commercial system", rate: 45, min: 80, max: 3000, def: 450, defFloors: 3, maxFloors: 10, minCost: 12000 },
  warehouse: { label: "Warehouse", standard: "BS EN 12845 commercial system", rate: 55, min: 200, max: 12000, def: 2000, defFloors: 1, maxFloors: 4, minCost: 15000 },
};

const PROPERTY_ORDER: PropertyKey[] = ["house", "flat", "newbuild", "office", "warehouse"];

const SYSTEM_LABEL: Record<SystemKey, string> = {
  unsure: "Recommended for me",
  domestic: "Domestic (BS 9251)",
  commercial: "Commercial (BS EN 12845)",
  mist: "Water mist",
};

const REASONS = [
  { value: "regs", label: "Building regulations / new build sign-off" },
  { value: "insurance", label: "Insurance requirement" },
  { value: "landlord", label: "Landlord / HMO compliance" },
  { value: "choice", label: "Personal choice / peace of mind" },
];

const gbp = (n: number) => `£${Math.round(n).toLocaleString("en-GB")}`;
const roundTo = (n: number, base: number) => Math.round(n / base) * base;

const STEP_NAMES = ["Property", "Size", "Details", "Estimate", "Contact"];

export default function EstimatorClient() {
  const [step, setStep] = useState(1);
  const [propertyType, setPropertyType] = useState<PropertyKey | null>(null);
  const [area, setArea] = useState(120);
  const [floors, setFloors] = useState(2);
  const [systemType, setSystemType] = useState<SystemKey>("unsure");
  const [reason, setReason] = useState(REASONS[0].value);
  const [timeline, setTimeline] = useState<TimelineKey | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [postcode, setPostcode] = useState("");
  const [callTime, setCallTime] = useState("morning");
  const [consent, setConsent] = useState(false);

  const [ref, setRef] = useState<string | null>(null);

  const property = propertyType ? PROPERTY[propertyType] : null;

  const estimateRange = useMemo(() => {
    if (!property) return null;
    const base = area * property.rate;
    const floorMult = 1 + (floors - 1) * 0.05;
    const sysMult = systemType === "mist" ? 1.2 : 1;
    const total = base * floorMult * sysMult;
    const low = Math.max(property.minCost, roundTo(total * 0.85, 50));
    const high = Math.max(low + 500, roundTo(total * 1.3, 50));
    return { low, high };
  }, [property, area, floors, systemType]);

  function selectPropertyType(key: PropertyKey) {
    setPropertyType(key);
    const p = PROPERTY[key];
    setArea(p.def);
    setFloors(p.defFloors);
  }

  const emailValid = /^\S+@\S+\.\S+$/.test(email);
  const canContinue =
    step === 1
      ? !!propertyType
      : step === 2
      ? true
      : step === 3
      ? !!timeline
      : step === 4
      ? true
      : step === 5
      ? name.trim().length > 1 &&
        emailValid &&
        phone.trim().length > 6 &&
        postcode.trim().length > 2 &&
        consent
      : false;

  function handleContinue() {
    if (!canContinue) return;
    if (step < 5) {
      setStep(step + 1);
    } else {
      setRef(`LFS-${Math.floor(100000 + Math.random() * 900000)}`);
    }
  }

  const showLive = step >= 2 && !!estimateRange && !ref;

  if (ref) {
    return (
      <div className={`${lato.className} min-h-screen bg-white text-[#1E1E1E] flex flex-col`}>
        <TopBar />
        <div className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full text-center">
            <div className="w-14 h-14 rounded-full bg-[#EA1B1B]/10 text-[#EA1B1B] flex items-center justify-center mx-auto mb-6">
              <svg width="26" height="26" viewBox="0 0 20 20" fill="none">
                <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1 className={`${mukta.className} font-extrabold text-2xl mb-3`}>
              Thanks{name ? `, ${name.split(" ")[0]}` : ""} &mdash; your estimate is on its way
            </h1>
            <p className="text-neutral-600 mb-6">
              A member of the team will call you to confirm details and book your free site survey.
            </p>
            <span className="inline-block font-mono text-sm border border-dashed border-neutral-300 rounded-lg px-4 py-2 mb-8 tracking-wide">
              REF: {ref}
            </span>
            <ol className="text-left space-y-3 max-w-xs mx-auto">
              {[
                "Estimate emailed to you now, for your records.",
                "We call within 1 working day to confirm scope.",
                "Free site survey booked at a time that suits you.",
              ].map((s, i) => (
                <li key={s} className="flex gap-3 text-sm text-neutral-600">
                  <span className="font-mono font-bold text-[#EA1B1B] flex-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <BottomCredit />
      </div>
    );
  }

  return (
    <div className={`${lato.className} min-h-screen bg-white text-[#1E1E1E]`}>
      <TopBar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid lg:grid-cols-[380px_1fr] gap-10 items-start">
          <IntroPanel />

          <div className="border border-neutral-200 rounded-2xl shadow-sm overflow-hidden bg-white">
            <div className="px-5 sm:px-7 pt-6">
              <div className="flex gap-1.5 mb-4" aria-hidden="true">
                {STEP_NAMES.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${
                      i + 1 <= step ? "bg-[#EA1B1B]" : "bg-neutral-200"
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between mb-5 font-mono text-xs uppercase tracking-wide text-neutral-400">
                <span>
                  Step <b className="text-[#EA1B1B]">{step}</b> of 5
                </span>
                <span>{STEP_NAMES[step - 1]}</span>
              </div>
            </div>

            <div className="px-5 sm:px-7 pb-2 min-h-[360px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {step === 1 && (
                    <StepPropertyType
                      selected={propertyType}
                      onSelect={selectPropertyType}
                    />
                  )}
                  {step === 2 && property && (
                    <StepSize
                      property={property}
                      area={area}
                      setArea={setArea}
                      floors={floors}
                      setFloors={setFloors}
                    />
                  )}
                  {step === 3 && (
                    <StepDetails
                      systemType={systemType}
                      setSystemType={setSystemType}
                      reason={reason}
                      setReason={setReason}
                      timeline={timeline}
                      setTimeline={setTimeline}
                    />
                  )}
                  {step === 4 && property && estimateRange && (
                    <StepEstimate
                      property={property}
                      area={area}
                      floors={floors}
                      systemType={systemType}
                      estimateRange={estimateRange}
                    />
                  )}
                  {step === 5 && (
                    <StepContact
                      name={name}
                      setName={setName}
                      email={email}
                      setEmail={setEmail}
                      phone={phone}
                      setPhone={setPhone}
                      postcode={postcode}
                      setPostcode={setPostcode}
                      callTime={callTime}
                      setCallTime={setCallTime}
                      consent={consent}
                      setConsent={setConsent}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="px-5 sm:px-7 pb-6">
              {showLive && (
                <div className="flex items-center justify-between gap-4 bg-neutral-50 rounded-xl px-4 py-3 mb-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    Running estimate
                  </span>
                  <span className="font-mono font-bold text-[#1E1E1E]">
                    {gbp(estimateRange!.low)} &ndash; {gbp(estimateRange!.high)}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-5 py-2.5 rounded-lg border border-neutral-300 text-neutral-600 text-sm font-semibold hover:border-[#1E1E1E] hover:text-[#1E1E1E] transition-colors"
                  >
                    Back
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  disabled={!canContinue}
                  onClick={handleContinue}
                  className="px-6 py-2.5 rounded-lg bg-[#EA1B1B] text-white text-sm font-semibold hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
                >
                  {step === 3
                    ? "See my estimate"
                    : step === 4
                    ? "Get this in writing"
                    : step === 5
                    ? "Send me my estimate"
                    : "Continue"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomCredit />
    </div>
  );
}

function TopBar() {
  return (
    <header className="border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <LfsLogo className="h-12 w-auto" showWordmark={false} />
        <span className={`${mukta.className} font-bold text-sm sm:text-base leading-tight`}>
          London Fire Sprinklers Ltd
        </span>
        <span className="ml-auto font-mono text-[11px] uppercase tracking-wide bg-neutral-100 text-neutral-500 rounded-full px-3 py-1.5 whitespace-nowrap">
          Serving Greater London
        </span>
      </div>
    </header>
  );
}

function IntroPanel() {
  return (
    <div>
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#EA1B1B] mb-4">
        <span className="w-2 h-2 rounded-full bg-[#EA1B1B] inline-block" />
        Instant estimator
      </div>
      <h1 className={`${mukta.className} font-extrabold text-3xl sm:text-4xl leading-[1.08] mb-4`}>
        Know your sprinkler install cost before the site visit.
      </h1>
      <p className="text-neutral-600 mb-8 max-w-[42ch]">
        Answer five quick questions and get a ballpark price for a domestic or
        commercial sprinkler system &mdash; no card details, no obligation.
      </p>

      <ul className="space-y-3 mb-8">
        {[
          "Installs to BS 9251 (domestic) & BS EN 12845 (commercial)",
          "Free, no-obligation follow-up site survey",
          "Fully insured engineers covering all London boroughs",
        ].map((t) => (
          <li key={t} className="flex gap-3 text-sm text-neutral-600">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 flex-none text-[#EA1B1B] mt-0.5">
              <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t}
          </li>
        ))}
      </ul>

      <div className="border border-neutral-200 rounded-2xl p-5 mb-6">
        <svg viewBox="0 0 280 130" className="w-full h-auto" role="img" aria-label="Diagram of a sprinkler head coverage area">
          <circle cx="140" cy="82" r="42" fill="none" stroke="#1E1E1E" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.35" />
          <line x1="140" y1="10" x2="140" y2="34" stroke="#9CA3AF" strokeWidth="2" />
          <rect x="128" y="34" width="24" height="8" rx="2" fill="#1E1E1E" />
          <path d="M132 42 L120 58 M148 42 L160 58 M140 44 L140 60" stroke="#EA1B1B" strokeWidth="2" strokeLinecap="round" />
          <circle cx="140" cy="44" r="3.5" fill="#EA1B1B" />
          <line x1="140" y1="82" x2="182" y2="82" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="2 3" />
          <text x="184" y="86" fontFamily="ui-monospace, monospace" fontSize="9" fill="#6B7280">
            ~2m radius
          </text>
        </svg>
        <p className="text-xs text-neutral-400 leading-relaxed mt-3">
          <b className="text-neutral-600 font-semibold">Standard quick-response head</b> &mdash; ceiling-mounted,
          activates individually at 68&deg;C, roughly 12m&sup2; coverage per head. Head count and spacing are
          confirmed at survey.
        </p>
      </div>

      <p className="text-xs text-neutral-400 border-t border-dashed border-neutral-200 pt-4 leading-relaxed">
        This is a working concept for review &mdash; wording, coverage figures and accreditation claims should be
        checked against London Fire Sprinklers&rsquo; actual certifications before it goes live.
      </p>
    </div>
  );
}

function BottomCredit() {
  return (
    <footer className="text-center text-xs text-neutral-400 py-8">
      Concept prototype prepared by The Big Bite for London Fire Sprinklers &middot; not a live site
    </footer>
  );
}

function OptionCard({
  checked,
  onSelect,
  title,
  subtitle,
  icon,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={checked}
      className={`text-left border-[1.5px] rounded-xl px-4 py-3.5 transition-colors ${
        checked
          ? "border-[#EA1B1B] bg-[#EA1B1B]/5"
          : "border-neutral-200 bg-neutral-50 hover:border-neutral-300"
      }`}
    >
      {icon && <div className="text-[#1E1E1E] mb-2">{icon}</div>}
      <div className={`font-semibold text-sm ${checked ? "text-[#EA1B1B]" : "text-[#1E1E1E]"}`}>{title}</div>
      {subtitle && <div className="text-xs text-neutral-400 mt-0.5">{subtitle}</div>}
    </button>
  );
}

function StepPropertyType({
  selected,
  onSelect,
}: {
  selected: PropertyKey | null;
  onSelect: (k: PropertyKey) => void;
}) {
  return (
    <div>
      <h2 className={`${mukta.className} font-bold text-xl mb-1.5`}>What kind of property is this?</h2>
      <p className="text-sm text-neutral-500 mb-5">
        This decides which British Standard applies and gives us a starting price per m&sup2;.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {PROPERTY_ORDER.map((key) => (
          <OptionCard
            key={key}
            checked={selected === key}
            onSelect={() => onSelect(key)}
            title={PROPERTY[key].label}
            subtitle={PROPERTY[key].standard}
          />
        ))}
      </div>
    </div>
  );
}

function StepSize({
  property,
  area,
  setArea,
  floors,
  setFloors,
}: {
  property: (typeof PROPERTY)[PropertyKey];
  area: number;
  setArea: (n: number) => void;
  floors: number;
  setFloors: (n: number) => void;
}) {
  return (
    <div>
      <h2 className={`${mukta.className} font-bold text-xl mb-1.5`}>Roughly how big is the space?</h2>
      <p className="text-sm text-neutral-500 mb-6">A rough figure is fine &mdash; we&rsquo;ll measure exactly at survey.</p>

      <div className="mb-7">
        <div className="flex justify-between items-baseline text-sm font-semibold mb-2">
          <span>Total floor area</span>
          <span className="font-mono text-[#EA1B1B]">{area} m&sup2;</span>
        </div>
        <input
          id="area-range"
          type="range"
          min={property.min}
          max={property.max}
          step={Math.max(5, Math.round(property.max / 80))}
          value={area}
          onChange={(e) => setArea(Number(e.target.value))}
          className="w-full accent-[#EA1B1B]"
        />
        <div className="flex justify-between text-xs font-mono text-neutral-400 mt-1">
          <span>{property.min}</span>
          <span>{property.max}</span>
        </div>
      </div>

      <div>
        <div className="text-sm font-semibold mb-2">Number of floors</div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setFloors(Math.max(1, floors - 1))}
            className="w-10 h-10 rounded-lg border border-neutral-300 text-lg hover:border-[#1E1E1E]"
            aria-label="Decrease floors"
          >
            &minus;
          </button>
          <span className="font-mono text-lg w-8 text-center">{floors}</span>
          <button
            type="button"
            onClick={() => setFloors(Math.min(property.maxFloors, floors + 1))}
            className="w-10 h-10 rounded-lg border border-neutral-300 text-lg hover:border-[#1E1E1E]"
            aria-label="Increase floors"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

function StepDetails({
  systemType,
  setSystemType,
  reason,
  setReason,
  timeline,
  setTimeline,
}: {
  systemType: SystemKey;
  setSystemType: (s: SystemKey) => void;
  reason: string;
  setReason: (r: string) => void;
  timeline: TimelineKey | null;
  setTimeline: (t: TimelineKey) => void;
}) {
  return (
    <div>
      <h2 className={`${mukta.className} font-bold text-xl mb-1.5`}>A bit more detail</h2>
      <p className="text-sm text-neutral-500 mb-6">
        Helps us recommend the right system and prioritise your callback.
      </p>

      <div className="mb-6">
        <div className="text-sm font-semibold mb-2">Sprinkler system</div>
        <div className="grid grid-cols-2 gap-2.5">
          {(Object.keys(SYSTEM_LABEL) as SystemKey[]).map((key) => (
            <OptionCard
              key={key}
              checked={systemType === key}
              onSelect={() => setSystemType(key)}
              title={SYSTEM_LABEL[key]}
            />
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="reason-select" className="text-sm font-semibold mb-2 block">
          What&rsquo;s driving this?
        </label>
        <select
          id="reason-select"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm bg-neutral-50"
        >
          {REASONS.map((r) => (
            <option key={r.value} value={r.value}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="text-sm font-semibold mb-2">Timeline</div>
        <div className="flex flex-wrap gap-2">
          {[
            { key: "urgent" as const, label: "Urgent — within 4 weeks" },
            { key: "planning" as const, label: "Planning — 1–3 months" },
            { key: "research" as const, label: "Early research" },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTimeline(t.key)}
              className={`rounded-full px-4 py-2 text-sm border-[1.5px] transition-colors ${
                timeline === t.key
                  ? "border-[#EA1B1B] bg-[#EA1B1B]/5 text-[#EA1B1B] font-semibold"
                  : "border-neutral-200 text-neutral-500 hover:border-neutral-300"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepEstimate({
  property,
  area,
  floors,
  systemType,
  estimateRange,
}: {
  property: (typeof PROPERTY)[PropertyKey];
  area: number;
  floors: number;
  systemType: SystemKey;
  estimateRange: { low: number; high: number };
}) {
  return (
    <div>
      <h2 className={`${mukta.className} font-bold text-xl mb-1.5`}>Your instant estimate</h2>
      <p className="text-sm text-neutral-500 mb-5">Ballpark only &mdash; confirmed after a free site survey.</p>

      <div className="rounded-2xl border border-neutral-200 bg-gradient-to-br from-[#EA1B1B]/5 to-neutral-50 p-6 text-center">
        <div className="text-xs uppercase tracking-wide text-neutral-400 mb-2">Estimated install cost</div>
        <div className="font-mono font-bold text-3xl sm:text-4xl text-[#1E1E1E]">
          {gbp(estimateRange.low)} &ndash; {gbp(estimateRange.high)}
        </div>
        <div className="text-sm text-neutral-500 mt-3">
          Based on a {area}m&sup2; {property.label.toLowerCase()}, {floors} floor{floors > 1 ? "s" : ""},{" "}
          {SYSTEM_LABEL[systemType].toLowerCase()} system.
        </div>
        <div className="grid grid-cols-3 gap-2.5 mt-5">
          {[
            { k: "Property", v: property.label },
            { k: "Area", v: `${area} m²` },
            { k: "System", v: property.standard },
          ].map((item) => (
            <div key={item.k} className="bg-white border border-neutral-200 rounded-lg px-2 py-2.5">
              <div className="text-[10px] uppercase tracking-wide text-neutral-400">{item.k}</div>
              <div className="text-xs font-semibold mt-0.5">{item.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepContact({
  name,
  setName,
  email,
  setEmail,
  phone,
  setPhone,
  postcode,
  setPostcode,
  callTime,
  setCallTime,
  consent,
  setConsent,
}: {
  name: string;
  setName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  postcode: string;
  setPostcode: (v: string) => void;
  callTime: string;
  setCallTime: (v: string) => void;
  consent: boolean;
  setConsent: (v: boolean) => void;
}) {
  const inputClass =
    "w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm bg-neutral-50 focus:border-[#1E1E1E] outline-none";
  return (
    <div>
      <h2 className={`${mukta.className} font-bold text-xl mb-1.5`}>Get this estimate in writing</h2>
      <p className="text-sm text-neutral-500 mb-5">
        We&rsquo;ll email your figures and call to book a free survey &mdash; usually within one working day.
      </p>

      <div className="mb-4">
        <label htmlFor="field-name" className="text-sm font-semibold mb-1.5 block">
          Full name
        </label>
        <input id="field-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Jordan Blake" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label htmlFor="field-email" className="text-sm font-semibold mb-1.5 block">
            Email
          </label>
          <input id="field-email" type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jordan@email.com" />
        </div>
        <div>
          <label htmlFor="field-phone" className="text-sm font-semibold mb-1.5 block">
            Phone
          </label>
          <input id="field-phone" type="tel" className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07..." />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div>
          <label htmlFor="field-postcode" className="text-sm font-semibold mb-1.5 block">
            Postcode
          </label>
          <input id="field-postcode" className={inputClass} value={postcode} onChange={(e) => setPostcode(e.target.value)} placeholder="SE1 ..." />
        </div>
        <div>
          <label htmlFor="field-calltime" className="text-sm font-semibold mb-1.5 block">
            Best time to call
          </label>
          <select id="field-calltime" className={inputClass} value={callTime} onChange={(e) => setCallTime(e.target.value)}>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
          </select>
        </div>
      </div>

      <label htmlFor="field-consent" className="flex gap-2.5 items-start text-xs text-neutral-500">
        <input id="field-consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-[#EA1B1B]" />
        I&rsquo;m happy for London Fire Sprinklers to contact me about this estimate. No spam, no third parties.
      </label>
    </div>
  );
}
