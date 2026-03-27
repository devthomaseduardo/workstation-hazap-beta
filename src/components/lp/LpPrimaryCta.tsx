import { type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { lpPrimaryCtaClass, type LpCtaDensity } from "@/lib/lp-ui";

type Props = Omit<HTMLMotionProps<"a">, "children"> & {
  children: ReactNode;
  fullWidth?: boolean;
  density?: LpCtaDensity;
};

export function LpPrimaryCta({ children, className, fullWidth, density, ...rest }: Props) {
  return (
    <motion.a
      className={cn(lpPrimaryCtaClass({ fullWidth, density }), className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...rest}
    >
      {children}
    </motion.a>
  );
}
