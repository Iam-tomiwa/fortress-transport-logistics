"use client";

import React, { useState } from "react";

interface CustomSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}

function CustomSelect({ label, value, options, onChange }: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-1 relative">
      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</label>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-fortress-dark border border-fortress-border rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fortress-gold hover:border-fortress-gold/50 transition-all text-left flex items-center justify-between cursor-pointer"
      >
        <span className="font-medium">{value}</span>
        <svg
          className={`w-4 h-4 text-fortress-gold transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* Overlay to catch clicks and close list */}
          <div 
            className="fixed inset-0 z-30 cursor-default" 
            onClick={() => setIsOpen(false)} 
          />
          {/* Custom Dropdown List */}
          <ul className="absolute z-40 w-full mt-1 bg-fortress-dark-gray border border-fortress-gold/30 rounded-sm shadow-[0_10px_30px_rgba(0,0,0,0.9)] max-h-60 overflow-y-auto focus:outline-none py-1 scrollbar-thin">
            {options.map((option) => (
              <li
                key={option}
                onClick={() => {
                  onChange(option);
                  setIsOpen(false);
                }}
                className={`cursor-pointer select-none py-2.5 px-4 text-sm transition-colors duration-150 ${
                  value === option
                    ? "text-fortress-black bg-fortress-gold font-bold"
                    : "text-gray-300 hover:bg-fortress-gold/15 hover:text-white"
                }`}
              >
                {option}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default function Contact() {
  const [activeTab, setActiveTab] = useState<"driver" | "commuter">("driver");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form states
  const [driverForm, setDriverForm] = useState({
    name: "",
    phone: "",
    email: "",
    experience: "1-3 years",
    license: "Class B (Cars & Vans)",
    notes: ""
  });

  const [commuterForm, setCommuterForm] = useState({
    name: "",
    email: "",
    route: "Abeokuta - Sagamu",
    interest: "Daily Commute"
  });

  const handleDriverChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDriverForm({ ...driverForm, [e.target.name]: e.target.value });
  };

  const handleCommuterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCommuterForm({ ...commuterForm, [e.target.name]: e.target.value });
  };

  const updateDriverSelect = (field: string, value: string) => {
    setDriverForm(prev => ({ ...prev, [field]: value }));
  };

  const updateCommuterSelect = (field: string, value: string) => {
    setCommuterForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate submission API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const resetForm = () => {
    setSubmitted(false);
    setDriverForm({
      name: "",
      phone: "",
      email: "",
      experience: "1-3 years",
      license: "Class B (Cars & Vans)",
      notes: ""
    });
    setCommuterForm({
      name: "",
      email: "",
      route: "Abeokuta - Sagamu",
      interest: "Daily Commute"
    });
  };

  return (
    <section id="join" className="relative bg-fortress-dark py-24 border-t border-fortress-border overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[300px] h-[300px] bg-fortress-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: CTA Info */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold tracking-[0.25em] text-fortress-gold uppercase mb-3">
              Join the Movement
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              BE A PART OF THE GREEN TRANSIT ERA
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Whether you are an experienced driver seeking respectful employment, a fleet owner looking to partner, or a commuter tired of long queues and pollution, Fortress has a space for you.
            </p>

            {/* Value Props */}
            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-fortress-gold/10 border border-fortress-gold/30 flex items-center justify-center">
                  <svg className="w-3 h-3 text-fortress-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-bold text-white uppercase tracking-wider">Empowering Drivers</p>
                  <p className="text-xs text-gray-400 mt-0.5">Dignified pay, security training, and stable operating schedules.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-fortress-gold/10 border border-fortress-gold/30 flex items-center justify-center">
                  <svg className="w-3 h-3 text-fortress-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-bold text-white uppercase tracking-wider">Premium Commuting</p>
                  <p className="text-xs text-gray-400 mt-0.5">Sustainable transit with standard safety and micro-comforts.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Form Panel */}
          <div className="lg:col-span-7">
            <div className="glass-panel-gold rounded-sm overflow-hidden p-6 sm:p-8 relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-fortress-gold/5 blur-2xl pointer-events-none" />

              {/* Submitted State */}
              {submitted ? (
                <div className="text-center py-12 space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-fortress-gold/15 border border-fortress-gold text-fortress-gold mb-2">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white">Application Received!</h4>
                    <p className="text-sm text-gray-400 max-w-sm mx-auto">
                      {activeTab === "driver" 
                        ? "Thank you for applying to drive with Fortress. Our recruitment team in Ogun State will review your details and call you shortly." 
                        : "Thank you for registering your interest! We will email you notifications as soon as routes open in your neighborhood."}
                    </p>
                  </div>
                  <button
                    onClick={resetForm}
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-sm border border-fortress-border bg-fortress-dark text-xs font-bold text-fortress-gold-light hover:border-fortress-gold transition-all duration-300"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Tabs Selector */}
                  <div className="flex border-b border-fortress-border pb-3">
                    <button
                      onClick={() => setActiveTab("driver")}
                      className={`flex-1 text-center pb-2.5 text-sm font-bold tracking-wider uppercase border-b-2 transition-all duration-200 ${
                        activeTab === "driver" 
                          ? "border-fortress-gold text-fortress-gold" 
                          : "border-transparent text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      Apply to Drive
                    </button>
                    <button
                      onClick={() => setActiveTab("commuter")}
                      className={`flex-1 text-center pb-2.5 text-sm font-bold tracking-wider uppercase border-b-2 transition-all duration-200 ${
                        activeTab === "commuter" 
                          ? "border-fortress-gold text-fortress-gold" 
                          : "border-transparent text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      Join Route Updates
                    </button>
                  </div>

                  {/* Form fields */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {activeTab === "driver" ? (
                      /* Driver Form Fields */
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
                            <input
                              type="text"
                              name="name"
                              value={driverForm.name}
                              onChange={handleDriverChange}
                              required
                              className="w-full bg-fortress-dark border border-fortress-border rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fortress-gold transition-all"
                              placeholder="e.g. Kolawole Segun"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-gray-400 uppercase">Phone Number</label>
                            <input
                              type="tel"
                              name="phone"
                              value={driverForm.phone}
                              onChange={handleDriverChange}
                              required
                              className="w-full bg-fortress-dark border border-fortress-border rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fortress-gold transition-all"
                              placeholder="e.g. +234 80 1234 5678"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
                          <input
                            type="email"
                            name="email"
                            value={driverForm.email}
                            onChange={handleDriverChange}
                            required
                            className="w-full bg-fortress-dark border border-fortress-border rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fortress-gold transition-all"
                            placeholder="e.g. driver@fortress.com"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <CustomSelect
                            label="Driving Experience"
                            value={driverForm.experience}
                            options={["Less than 1 year", "1-3 years", "3-5 years", "5+ years"]}
                            onChange={(val) => updateDriverSelect("experience", val)}
                          />
                          <CustomSelect
                            label="License Type"
                            value={driverForm.license}
                            options={["Class B (Cars & Vans)", "Class C (Trucks & Buses)", "Class E (Commercial)"]}
                            onChange={(val) => updateDriverSelect("license", val)}
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-400 uppercase">Additional Notes / References</label>
                          <textarea
                            name="notes"
                            value={driverForm.notes}
                            onChange={handleDriverChange}
                            rows={3}
                            className="w-full bg-fortress-dark border border-fortress-border rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fortress-gold transition-all resize-none"
                            placeholder="Tell us about your previous transit/logistics experience..."
                          />
                        </div>
                      </>
                    ) : (
                      /* Commuter Form Fields */
                      <>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
                          <input
                            type="text"
                            name="name"
                            value={commuterForm.name}
                            onChange={handleCommuterChange}
                            required
                            className="w-full bg-fortress-dark border border-fortress-border rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fortress-gold transition-all"
                            placeholder="e.g. Oluwatosin Adebayo"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
                          <input
                            type="email"
                            name="email"
                            value={commuterForm.email}
                            onChange={handleCommuterChange}
                            required
                            className="w-full bg-fortress-dark border border-fortress-border rounded-sm px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fortress-gold transition-all"
                            placeholder="e.g. commuter@domain.com"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <CustomSelect
                            label="Preferred Route"
                            value={commuterForm.route}
                            options={["Abeokuta - Sagamu", "Mowe - Ibafo - Berger", "Abeokuta - Sango Ota", "Ijebu Ode - Sagamu"]}
                            onChange={(val) => updateCommuterSelect("route", val)}
                          />
                          <CustomSelect
                            label="Frequency"
                            value={commuterForm.interest}
                            options={["Daily Commute", "Weekly Travel", "Occasional Logistics"]}
                            onChange={(val) => updateCommuterSelect("interest", val)}
                          />
                        </div>
                      </>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center px-6 py-3.5 mt-2 rounded-sm bg-gold-gradient text-sm font-bold text-fortress-black hover:brightness-110 disabled:opacity-50 transition-all duration-300 shadow-[0_4px_15px_rgba(197,160,89,0.15)]"
                    >
                      {loading ? (
                        <div className="flex items-center space-x-2">
                          <svg className="animate-spin h-5 w-5 text-fortress-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Processing Application...</span>
                        </div>
                      ) : (
                        <span>Submit Application</span>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
