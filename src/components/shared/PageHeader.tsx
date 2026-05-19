import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { AiBadge } from "./AiBadge";

interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: ReactNode;
  aiAssisted?: boolean;
}

export function PageHeader({
  title,
  description,
  actions,
  aiAssisted,
}: PageHeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
    >
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {title}
          </h1>
          {aiAssisted && <AiBadge />}
        </div>
        {description && (
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground md:text-base">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </motion.header>
  );
}
