import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Autopsy } from "../types";
import PhotoPlaceholder from "./PhotoPlaceholder";

export const AutopsyCard: React.FC<{ autopsy: Autopsy }> = ({ autopsy }) => {
  const getTypeColor = (type?: string) => {
    switch (type) {
      case "PERFORMANCE": return "bg-accent text-white";
      case "PRIOR-SHOP": return "bg-gold text-white";
      default: return "bg-bg-elevated/80 text-text-muted";
    }
  };

  return (
    <Link to={`/autopsies/${autopsy.id}`} className="group block border border-border-hairline overflow-hidden relative bg-bg-primary hover:bg-bg-elevated transition-colors duration-300">
      <div className="absolute top-[-2px] left-0 right-0 h-[2px] bg-accent group-hover:top-0 transition-all duration-300 z-30" />
      
      <div className="aspect-[4/3] relative border-b border-border-hairline">
        <div className={`absolute top-4 left-4 z-20 font-mono text-[9px] px-2 py-0.5 tracking-widest ${getTypeColor(autopsy.type)}`}>
          {autopsy.type || "REPAIR"}
        </div>
        <PhotoPlaceholder 
          ref={autopsy.id} 
          description={`As-found condition or work-in-progress photograph for ${autopsy.id}, plate-redacted.`} 
          aspectRatio="4/3" 
          className="w-full h-full grayscale opacity-80 group-hover:grayscale-0 transition-all duration-700" 
        />
      </div>

      <div className="p-8 space-y-6">
        <div className="flex items-center justify-between border-b border-border-hairline pb-4">
          <span className="font-mono text-[13px] text-accent tracking-widest">{autopsy.id}</span>
          <span className="font-mono text-[13px] text-text-primary/50 tracking-widest uppercase">{autopsy.platform}</span>
        </div>

        <h3 className="font-display text-[24px] md:text-[32px] text-text-primary group-hover:text-accent transition-colors leading-[1.1] uppercase">
          {autopsy.title}
        </h3>

        <div className="flex items-center justify-between pt-2 border-t border-border-hairline/50 mt-4">
          <div className="space-y-0.5 pt-2">
            <p className="text-[14px] text-text-muted italic">Diagnosed by {autopsy.engineer}</p>
            <p className="font-mono text-[11px] text-text-muted/50 tracking-widest uppercase mt-1">{autopsy.date}</p>
          </div>
          <ArrowRight className="w-5 h-5 text-text-muted transition-transform group-hover:translate-x-2 duration-300" />
        </div>
      </div>
    </Link>
  );
}

export function DivisionDoor({ title, subline, cta, image, path, side }: { title: string, subline: string, cta: string, image: string, path: string, side: "left" | "right" }) {
  const alignClass = side === "left" ? "items-start border-r" : "items-start xl:items-end border-l-0 xl:border-l";
  const textClass = side === "left" ? "text-left" : "text-left xl:text-right";
  
  const processStrip = side === "left" 
    ? "BASELINE · SPECIFY · BUILD · VERIFY" 
    : "DIAGNOSE · DOCUMENT · INTERVENE · VERIFY";
  
  const hoverColor = side === "left" ? "group-hover:text-accent" : "group-hover:text-signal";

  return (
    <Link to={path} className={`relative h-[60vh] md:h-[700px] lg:h-[800px] group overflow-hidden border border-border-hairline bg-bg-primary flex flex-col justify-end ${alignClass}`}>
      <div className="absolute top-[-2px] left-0 right-0 h-[2px] bg-accent group-hover:top-0 transition-all duration-300 z-30" />
      
      <div className="absolute inset-0 z-0 overflow-hidden">
        <PhotoPlaceholder 
          description={image} 
          className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-60 group-hover:scale-[1.01] transition-all duration-700 ease-out border-0" 
        />
      </div>

      <div className="absolute top-0 left-0 right-0 p-8 flex justify-center z-20 border-b border-border-hairline bg-bg-primary/80 backdrop-blur-sm">
         <span className={`font-mono text-[10px] tracking-[0.3em] uppercase text-text-muted transition-colors duration-300 ${hoverColor}`}>
           {processStrip}
         </span>
      </div>
      
      <div className={`relative z-20 p-10 md:p-16 flex flex-col justify-end h-full w-full ${textClass}`}>
        <div className="mt-auto transition-transform duration-500 transform group-hover:-translate-y-4 w-full">
           <h2 className="font-display text-[72px] md:text-[110px] text-text-primary mb-6 leading-[0.85] tracking-tight">{title}</h2>
           <p className={`font-body text-[20px] md:text-[24px] text-text-muted mb-12 max-w-md group-hover:text-text-primary transition-colors duration-300 ${side === 'left' ? '' : 'xl:ml-auto'}`}>
             {subline}
           </p>
        </div>
        <div className={`flex items-center gap-4 font-mono text-[13px] tracking-[0.2em] text-text-primary mt-auto border-t border-border-hairline pt-8 uppercase w-full ${side === 'left' ? 'justify-start' : 'justify-start xl:justify-end'}`}>
          {cta} <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-3 text-accent" />
        </div>
      </div>
    </Link>
  );
}
