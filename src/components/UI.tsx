import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  key?: string | number;
}

export function Card({ children, className, title, subtitle }: CardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-blue-500/10 hover:border-blue-500/30 transition-all duration-300 group relative overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/[0.02] group-hover:to-purple-500/[0.02] transition-all duration-500" />
      <div className="relative z-10">
        {(title || subtitle) && (
          <div className="mb-6">
            {title && <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{title}</h3>}
            {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </motion.div>
  );
}

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: 'blue' | 'purple' | 'orange' | 'green';
}

export function StatCard({ title, value, icon: Icon, trend, color }: StatCardProps) {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600 shadow-blue-500/20",
    purple: "from-purple-500 to-purple-600 shadow-purple-500/20",
    orange: "from-orange-500 to-orange-600 shadow-orange-500/20",
    green: "from-emerald-500 to-emerald-600 shadow-emerald-500/20",
  };

  const bgClasses = {
    blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
    purple: "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
    orange: "bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400",
    green: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400",
  };

  return (
    <Card className="flex items-center gap-6">
      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg bg-gradient-to-br", colorClasses[color])}>
        <Icon className="text-white w-7 h-7" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
        <div className="flex items-end gap-3">
          <h4 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</h4>
          {trend && (
            <span className={cn(
              "text-xs font-bold px-2 py-0.5 rounded-full mb-1",
              trend.isPositive ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
            )}>
              {trend.isPositive ? '+' : '-'}{trend.value}%
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
