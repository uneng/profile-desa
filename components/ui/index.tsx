"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionHeader({ badge, title, subtitle, center = true }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${center ? "text-center" : ""}`}
    >
      {badge && (
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold font-body bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 mb-3 tracking-wider uppercase">
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-base-primary mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="font-body text-base-secondary max-w-2xl mx-auto text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`bg-surface-2 border border-surface rounded-2xl overflow-hidden ${
        hover ? "hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

interface StatCardProps {
  value: string;
  label: string;
  icon?: ReactNode;
  color?: string;
}

export function StatCard({ value, label, icon, color = "emerald" }: StatCardProps) {
  const colorMap: Record<string, string> = {
    emerald: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400",
    earth: "bg-earth-50 dark:bg-earth-900/20 text-earth-600 dark:text-earth-400",
    blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
    purple: "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="bg-surface-2 border border-surface rounded-2xl p-6 text-center"
    >
      {icon && (
        <div className={`w-12 h-12 rounded-xl ${colorMap[color]} flex items-center justify-center mx-auto mb-3`}>
          {icon}
        </div>
      )}
      <div className="font-display text-3xl font-bold text-base-primary">{value}</div>
      <div className="font-body text-sm text-base-secondary mt-1">{label}</div>
    </motion.div>
  );
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string[];
}

export function PageHeader({ title, subtitle, breadcrumb }: PageHeaderProps) {
  return (
    <div className="relative bg-emerald-950 dark:bg-gray-950 pt-24 pb-16 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,#059669,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,#d4872a,transparent_50%)]" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumb && (
          <div className="flex items-center gap-2 mb-4 text-xs font-body text-emerald-300/70">
            {breadcrumb.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                <span className={i === breadcrumb.length - 1 ? "text-emerald-300" : ""}>{item}</span>
              </span>
            ))}
          </div>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold text-white mb-4"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-body text-emerald-200/70 text-lg max-w-2xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  );
}
