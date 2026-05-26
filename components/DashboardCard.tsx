'use client';

import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface DashboardCardProps {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
  delay?: number;
}

export function DashboardCard({
  title,
  children,
  icon,
  className = '',
  delay = 0,
}: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className={`bg-gradient-to-br from-white to-pink-50 border-pink-100 ${className}`}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            {icon && <div className="text-2xl text-pink-500">{icon}</div>}
            <h3 className="font-semibold text-gray-900">{title}</h3>
          </div>
          {children}
        </div>
      </Card>
    </motion.div>
  );
}
