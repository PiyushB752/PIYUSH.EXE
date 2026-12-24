import type { ReactNode } from "react";
import { Minus, Square, X } from "lucide-react";

interface WindowProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export default function Window({
  title,
  children,
  className = "",
}: WindowProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-[#343741] bg-[#1B1E26] shadow-[0_20px_60px_rgba(0,0,0,0.2)] ${className}`}
    >
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-[#343741] bg-[#242834] px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#EB1E4E]"
            aria-hidden="true"
          />
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#FFB60A]"
            aria-hidden="true"
          />
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#06EFB1]"
            aria-hidden="true"
          />
        </div>

        <span className="truncate px-3 font-mono text-[10px] text-[#A6A8B2] sm:text-xs">
          {title}
        </span>

        <div className="flex items-center gap-2 text-[#686D79]">
          <Minus size={12} />
          <Square size={10} />
          <X size={12} />
        </div>
      </div>

      {/* Window Content */}
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}