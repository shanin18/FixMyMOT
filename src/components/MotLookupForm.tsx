"use client";

import { useState } from "react";

type Step = "lookup" | "details" | "success";

interface FormData {
  plate: string;
  postcode: string;
  name: string;
  phone: string;
  email: string;
  failureReason: string;
}

const FAILURE_REASONS = [
  "Brakes",
  "Tyres",
  "Lights / Electrics",
  "Suspension",
  "Exhaust / Emissions",
  "Steering",
  "Bodywork / Structure",
  "Windscreen / Wipers",
  "Engine warning light",
  "Other / Advisory items",
];

export default function MotLookupForm() {
  const [step, setStep] = useState<Step>("lookup");
  const [form, setForm] = useState<FormData>({
    plate: "",
    postcode: "",
    name: "",
    phone: "",
    email: "",
    failureReason: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  function set(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validateLookup() {
    const e: Partial<FormData> = {};
    if (!form.plate.trim()) e.plate = "Please enter your registration plate.";
    if (!form.postcode.trim()) e.postcode = "Please enter your postcode.";
    return e;
  }

  function validateDetails() {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.phone.trim()) e.phone = "Please enter your phone number.";
    if (!form.email.trim() || !form.email.includes("@")) e.email = "Please enter a valid email.";
    if (!form.failureReason) e.failureReason = "Please select a failure reason.";
    return e;
  }

  function handleLookupSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateLookup();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStep("details");
  }

  function handleDetailsSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateDetails();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setStep("success");
  }

  if (step === "success") {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 text-center max-w-md mx-auto">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[#0d1b2a] mb-2">You&apos;re all set!</h3>
        <p className="text-gray-600 mb-1">
          We&apos;re matching <span className="font-bold text-[#d62b31]">{form.plate.toUpperCase()}</span> with vetted garages near <strong>{form.postcode.toUpperCase()}</strong>.
        </p>
        <p className="text-gray-600 text-sm mt-3">
          You&apos;ll receive up to 3 free quotes by phone or email within <strong>2 hours</strong>. No obligation to book.
        </p>
        <button
          onClick={() => { setStep("lookup"); setForm({ plate: "", postcode: "", name: "", phone: "", email: "", failureReason: "" }); }}
          className="mt-6 text-sm text-[#d62b31] underline hover:text-[#b01f24]"
        >
          Submit another vehicle
        </button>
      </div>
    );
  }

  if (step === "details") {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 max-w-md mx-auto w-full">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-[#ffc000] border-2 border-black rounded px-3 py-1 font-black tracking-widest text-black text-sm">
            {form.plate.toUpperCase() || "AB12 CDE"}
          </div>
          <div>
            <p className="text-xs text-gray-500">Step 2 of 2</p>
            <p className="font-semibold text-[#0d1b2a] text-sm">Your contact details</p>
          </div>
        </div>

        <form onSubmit={handleDetailsSubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              placeholder="e.g. Sarah Johnson"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#d62b31] focus:border-transparent"
            />
            {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="e.g. 07700 900123"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#d62b31] focus:border-transparent"
            />
            {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="e.g. sarah@example.co.uk"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#d62b31] focus:border-transparent"
            />
            {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Main Failure Reason</label>
            <select
              value={form.failureReason}
              onChange={(e) => set("failureReason", e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#d62b31] focus:border-transparent bg-white"
            >
              <option value="">Select reason...</option>
              {FAILURE_REASONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            {errors.failureReason && <p className="text-red-600 text-xs mt-1">{errors.failureReason}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-[#d62b31] hover:bg-[#b01f24] text-white font-bold py-3.5 rounded-lg transition-colors text-base mt-2"
          >
            Get My Free Quotes →
          </button>

          <p className="text-xs text-gray-400 text-center">
            No obligation. We&apos;ll never share your details with anyone outside our garage network.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 max-w-md mx-auto w-full" id="get-quotes">
      <h2 className="text-xl font-bold text-[#0d1b2a] mb-1">Get Free Repair Quotes</h2>
      <p className="text-sm text-gray-500 mb-5">Enter your reg plate &amp; postcode to match with local garages.</p>

      <form onSubmit={handleLookupSubmit} className="space-y-4" noValidate>
        {/* UK Plate input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Registration Plate</label>
          <div className="flex items-stretch rounded-lg overflow-hidden border-2 border-black shadow-sm">
            {/* GB badge */}
            <div className="bg-[#003399] flex flex-col items-center justify-center px-2 py-1 min-w-[36px]">
              <div className="text-yellow-300 text-[8px] font-bold leading-none mb-0.5">⭐⭐⭐</div>
              <span className="text-white text-[10px] font-black tracking-wider">GB</span>
            </div>
            <input
              type="text"
              value={form.plate}
              onChange={(e) => set("plate", e.target.value.toUpperCase())}
              placeholder="AB12 CDE"
              maxLength={8}
              className="plate-input flex-1 border-0 rounded-none"
              aria-label="Vehicle registration plate"
            />
          </div>
          {errors.plate && <p className="text-red-600 text-xs mt-1">{errors.plate}</p>}
        </div>

        {/* Postcode */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Your Postcode</label>
          <input
            type="text"
            value={form.postcode}
            onChange={(e) => set("postcode", e.target.value.toUpperCase())}
            placeholder="e.g. M1 1AE"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#d62b31] focus:border-transparent"
          />
          {errors.postcode && <p className="text-red-600 text-xs mt-1">{errors.postcode}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-[#d62b31] hover:bg-[#b01f24] text-white font-bold py-3.5 rounded-lg transition-colors text-base"
        >
          Find Local Garages →
        </button>

        <div className="flex items-center justify-center gap-4 text-xs text-gray-400 pt-1">
          <span className="flex items-center gap-1">✓ Free quotes</span>
          <span className="flex items-center gap-1">✓ No obligation</span>
          <span className="flex items-center gap-1">✓ Vetted garages</span>
        </div>
      </form>
    </div>
  );
}
