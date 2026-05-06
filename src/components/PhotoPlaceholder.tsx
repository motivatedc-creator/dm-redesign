interface PhotoPlaceholderProps {
  ref?: string;
  description: string;
  caption?: string;
  aspectRatio?: string;
  className?: string;
}

export default function PhotoPlaceholder({ ref, description, caption, aspectRatio = "16/9", className = "" }: PhotoPlaceholderProps) {
  return (
    <div
      style={{ aspectRatio }}
      className={`relative bg-bg-elevated border border-border-hairline overflow-hidden ${className}`}
    >
      {/* Diagonal hatch pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.06) 8px, rgba(255,255,255,0.06) 9px)`,
        }}
      />
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <span className="font-mono text-[10px] text-text-muted tracking-[0.15em] uppercase mb-2">PHOTOGRAPHY · TBD</span>
        {ref && <span className="font-mono text-[11px] text-accent tracking-[0.08em] mb-2">{ref}</span>}
        <span className="font-mono text-[9px] text-text-muted/60 tracking-[0.08em] uppercase max-w-[280px] leading-relaxed">{description}</span>
      </div>
      {/* Optional caption strip */}
      {caption && (
        <div className="absolute bottom-0 left-0 right-0 px-3 py-2 border-t border-border-hairline bg-bg-elevated">
          <span className="font-mono text-[9px] text-text-muted tracking-[0.06em]">{caption}</span>
        </div>
      )}
    </div>
  );
}
