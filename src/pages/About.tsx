import { SectionHeader, Button } from "../components/UI";

export default function About() {
  return (
    <div className="pt-20">
      <section className="relative h-[60vh] flex items-center px-5 border-b border-border-hairline">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale opacity-20" 
            alt="Facility"
          />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto">
          <SectionHeader 
            eyebrow="DRIVERMADE · ABOUT"
            title="A PRECISION TUNING FACILITY IN ABU DHABI."
            subline="Performance is the soul of what we do. Repair is how we earn the right to do it."
          />
        </div>
      </section>

      <section className="py-32 px-5">
        <div className="max-w-[720px] mx-auto space-y-32">
          
          <div className="space-y-12">
            <h3 className="font-mono text-xs text-accent uppercase tracking-widest">01 · WHO BUILT THIS</h3>
            <div className="prose prose-invert prose-barlow text-xl text-text-muted leading-relaxed space-y-8">
              <p className="text-text-primary italic">"DriverMade started with a problem I kept seeing."</p>
              <p>Customers were paying tuning shops to install hardware on cars that hadn't been properly diagnosed. They were paying repair shops to swap parts until symptoms disappeared. I built DriverMade to do it differently.</p>
              <p>Every job we take on is diagnosed before it's quoted, documented before it's invoiced, and verified before the car leaves the bench. The customer keeps the file.</p>
            </div>
            <div className="pt-10 border-t border-border-hairline">
               <span className="font-mono text-verify text-sm uppercase tracking-[0.2em]">Hassan A. · FOUNDER</span>
            </div>
          </div>

          <div className="space-y-12">
            <h3 className="font-mono text-xs text-accent uppercase tracking-widest">02 · THE FACILITY</h3>
            <p className="text-xl text-text-muted leading-relaxed">
              DriverMade operates out of Musaffah, Abu Dhabi. The facility is built around the bench: a diagnostic-first floor plan with the scan-tool stack, oscilloscope station, and dyno set up so a single engineer can move between them without losing context.
            </p>
          </div>

          <div className="space-y-12">
            <h3 className="font-mono text-xs text-accent uppercase tracking-widest">03 · PHILOSOPHY</h3>
            <div className="space-y-16">
               <div className="space-y-4">
                  <h4 className="font-display text-3xl text-text-primary">"THE PROCESS IS THE PRODUCT."</h4>
                  <p className="text-text-muted">The work itself is the brand. The Method is the spine. Diagnose, document, intervene, verify — in that order, every time.</p>
               </div>
               <div className="space-y-4">
                  <h4 className="font-display text-3xl text-text-primary">"ONE HOUR. ONE ENGINEER. ONE FILE YOU OWN."</h4>
                  <p className="text-text-muted">Diagnostic is not a free service we recover on parts we'll sell you later. It’s a deliverable. AED 650. The file is yours.</p>
               </div>
            </div>
          </div>

        </div>
      </section>

      <section className="py-32 px-5 border-t border-border-hairline text-center bg-bg-elevated">
          <SectionHeader align="center" eyebrow="VISIT THE BENCH" title="BY APPOINTMENT." />
          <div className="flex justify-center gap-6">
             <Button onClick={() => window.location.href='/repair/diagnostic-intake'}>BOOK A DIAGNOSTIC</Button>
             <Button variant="secondary">VIEW ON MAP</Button>
          </div>
      </section>
    </div>
  );
}
