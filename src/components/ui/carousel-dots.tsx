import * as React from "react";
import type { CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type CarouselDotsProps = {
  api: CarouselApi | undefined;
  count: number;
  className?: string;
};

export function CarouselDots({ api, count, className }: CarouselDotsProps) {
  const [selected, setSelected] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  if (count <= 1) return null;

  return (
    <div className={cn("flex justify-center gap-2 pt-5", className)} aria-label="Navegação do carrossel">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          className={cn(
            "h-2 rounded-full transition-all duration-300",
            selected === i ? "w-7 bg-primary" : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50",
          )}
          aria-label={`Slide ${i + 1} de ${count}`}
          onClick={() => api?.scrollTo(i)}
        />
      ))}
    </div>
  );
}
