import { PropsWithChildren } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  reverse?: boolean;
  pauseOnHover?: boolean;
  className?: string;
}

export const Marquee = ({ reverse = false, pauseOnHover = false, className, children }: PropsWithChildren<MarqueeProps>) => {
  return (
    <div
      className={cn(
        "marquee overflow-hidden",
        pauseOnHover && "marquee-hover-pause",
        reverse && "marquee-reverse",
        className,
      )}
    >
      <div className="marquee__track">
        {children}
        {children}
      </div>
    </div>
  );
};
