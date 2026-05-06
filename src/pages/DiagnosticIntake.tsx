import { useState } from "react";
import { Button, SectionHeader } from "../components/UI";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const steps = ["INTENT", "VEHICLE", "SPECIFICS", "CONFIRM"];

export default function DiagnosticIntake() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    intent: "",
    make: "",
    model: "",
    year: "",
    mileage: "",
    symptom: "",
    name: "",
    phone: "",
    email: "",
    feeAccepted: false
  });

  const next = () => setStep(s => Math.min(steps.length - 1, s + 1));
  const back = () => setStep(s => Math.max(0, s - 1));

  return (
    <div className="pt-32 pb-20 px-5 min-h-screen bg-bg-primary blueprint-grid relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.03)_0%,transparent_70%)] pointer-events-none mix-blend-multiply" />
      <div className="max-w-[720px] mx-auto relative z-10">
        
        {/* Progress Bar */}
        <div className="mb-16">
          <div className="flex justify-between mb-4">
             {steps.map((s, i) => (
                <div key={s} className="flex flex-col gap-2">
                   <span className={`font-mono text-[10px] tracking-widest ${step === i ? "text-accent" : "text-text-muted/40"}`}>
                     {String(i + 1).padStart(2, '0')} {s}
                   </span>
                </div>
             ))}
          </div>
          <div className="h-[2px] bg-border-hairline flex">
             {steps.map((_, i) => (
               <div 
                 key={i} 
                 className={`h-full transition-all duration-300 ${
                   i < step ? "bg-accent w-1/4" : i === step ? "bg-accent/40 w-1/4" : "w-1/4"
                 }`} 
               />
             ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div 
              key="step0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <SectionHeader eyebrow="01 / 04 · INTENT" title="WHAT BRINGS YOU IN?" subline="Pick the closest match. We'll tailor the next steps." />
              <div className="grid grid-cols-1 gap-4">
                {[
                  { id: "REPAIR", title: "CHECK ENGINE LIGHT / ACTIVE FAULT", sub: "A warning light is on, or the car is showing a clear symptom." },
                  { id: "INTERMITTENT", title: "INTERMITTENT ISSUE", sub: "Something's off, but it doesn't always show up." },
                  { id: "PERFORMANCE", title: "PERFORMANCE CONSULTATION", sub: "Calibration, build direction, or a baseline audit." },
                  { id: "PRE-PURCHASE", title: "PRE-PURCHASE INSPECTION", sub: "Considering buying a car. Want it diagnosed before you sign." }
                ].map(opt => (
                  <button 
                    key={opt.id}
                    onClick={() => { setFormData({...formData, intent: opt.id}); next(); }}
                    className={`text-left p-8 border transition-all ${
                      formData.intent === opt.id ? "border-accent bg-accent/5" : "border-border-hairline hover:border-accent"
                    }`}
                  >
                    <h3 className="font-display text-2xl text-text-primary mb-2">{opt.title}</h3>
                    <p className="text-text-muted text-sm">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <SectionHeader eyebrow="02 / 04 · VEHICLE" title="TELL US ABOUT YOUR CAR." />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-4">
                    <label className="block font-mono text-[11px] text-text-muted uppercase">Make</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-border-hairline py-2 text-text-primary focus:border-accent outline-none font-body text-xl" 
                      placeholder="e.g. BMW" 
                      value={formData.make}
                      onChange={e => setFormData({...formData, make: e.target.value})}
                    />
                 </div>
                 <div className="space-y-4">
                    <label className="block font-mono text-[11px] text-text-muted uppercase">Model</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-border-hairline py-2 text-text-primary focus:border-accent outline-none font-body text-xl" 
                      placeholder="e.g. M2" 
                      value={formData.model}
                      onChange={e => setFormData({...formData, model: e.target.value})}
                    />
                 </div>
                 <div className="space-y-4">
                    <label className="block font-mono text-[11px] text-text-muted uppercase">Year</label>
                    <input 
                      type="number" 
                      className="w-full bg-transparent border-b border-border-hairline py-2 text-text-primary focus:border-accent outline-none font-body text-xl" 
                      placeholder="e.g. 2022" 
                      value={formData.year}
                      onChange={e => setFormData({...formData, year: e.target.value})}
                    />
                 </div>
                 <div className="space-y-4">
                    <label className="block font-mono text-[11px] text-text-muted uppercase">Mileage (KM)</label>
                    <input 
                      type="number" 
                      className="w-full bg-transparent border-b border-border-hairline py-2 text-text-primary focus:border-accent outline-none font-body text-xl" 
                      placeholder="e.g. 42000" 
                      value={formData.mileage}
                      onChange={e => setFormData({...formData, mileage: e.target.value})}
                    />
                 </div>
              </div>
              <div className="flex gap-4 pt-10">
                 <Button variant="secondary" onClick={back} className="flex-1">BACK</Button>
                 <Button onClick={next} className="flex-1">CONTINUE</Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <SectionHeader eyebrow="03 / 04 · SPECIFICS" title="WHAT'S THE CAR DOING?" />
              <div className="space-y-8">
                 <div className="space-y-4">
                    <label className="block font-mono text-[11px] text-text-muted uppercase">Describe the symptoms or goal</label>
                    <textarea 
                      rows={5}
                      className="w-full bg-bg-elevated border border-border-hairline p-6 text-text-primary focus:border-accent outline-none font-body text-lg resize-none" 
                      placeholder="The more detail the better..." 
                      value={formData.symptom}
                      onChange={e => setFormData({...formData, symptom: e.target.value})}
                    />
                 </div>
              </div>
              <div className="flex gap-4 mt-10">
                 <Button variant="secondary" onClick={back} className="flex-1">BACK</Button>
                 <Button onClick={next} className="flex-1">CONTINUE</Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12"
            >
              <SectionHeader eyebrow="04 / 04 · CONFIRM" title="LET'S GET YOU ON THE BENCH." />
              <div className="grid grid-cols-1 gap-8">
                 <div className="space-y-4">
                    <label className="block font-mono text-[11px] text-text-muted uppercase">Your Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-transparent border-b border-border-hairline py-2 text-text-primary focus:border-accent outline-none font-body text-xl" 
                      placeholder="First name · Last name" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                 </div>
                 <div className="space-y-4">
                    <label className="block font-mono text-[11px] text-text-muted uppercase">Phone (WhatsApp Preferred)</label>
                    <div className="flex items-center gap-4 border-b border-border-hairline">
                       <span className="font-mono text-text-muted opacity-40">+971</span>
                       <input 
                        type="tel" 
                        className="w-full bg-transparent py-2 text-text-primary outline-none font-body text-xl" 
                        placeholder="50 123 4567" 
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                 </div>
              </div>

              <div className="bg-bg-elevated border border-border-hairline p-8 space-y-6">
                 <p className="text-text-muted text-sm leading-relaxed italic">
                   Diagnostic hour: AED 650. One hour, one engineer, full-stack diagnostic. The fee covers the file you keep regardless of whether you proceed with us.
                 </p>
                 <label className="flex items-center gap-4 cursor-pointer group">
                    <div className={`w-6 h-6 border flex items-center justify-center transition-all ${
                      formData.feeAccepted ? "bg-accent border-accent text-text-primary" : "border-border-hairline group-hover:border-accent"
                    }`}>
                       {formData.feeAccepted && <Check className="w-4 h-4" />}
                       <input 
                         type="checkbox" 
                         className="hidden" 
                         checked={formData.feeAccepted}
                         onChange={e => setFormData({...formData, feeAccepted: e.target.checked})}
                       />
                    </div>
                    <span className="font-display tracking-[0.1em] text-text-primary uppercase select-none">I understand the AED 650 diagnostic fee.</span>
                 </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
                 <Button onClick={() => alert('Intake brief generated')} variant="secondary">DOWNLOAD INTAKE BRIEF</Button>
                 <Button onClick={() => alert('WhatsApp redirecting...')} variant="whatsapp">CONTINUE ON WHATSAPP</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
