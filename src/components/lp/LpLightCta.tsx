import { type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { lpLightCtaClass } from "@/lib/lp-ui";

type Props = Omit<HTMLMotionProps<"a">, "children"> & {
  children: ReactNode;
  fullWidth?: boolean;
};

export function LpLightCta({ children, className, fullWidth, ...rest }: Props) {
  return (
    <motion.a
      className={cn(lpLightCtaClass({ fullWidth }), className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...rest}
    >
      {children}
    </motion.a>
  );
}
