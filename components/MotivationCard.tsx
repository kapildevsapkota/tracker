'use client';

import { useDashboardStore } from '@/lib/store';
import { DashboardCard } from './DashboardCard';

const MOTIVATIONS = [
  "You're doing amazing! Every step counts. 💪",
  "PCOS is manageable with consistency. You've got this! 🌟",
  "Progress, not perfection. Keep going! 🚀",
  "Your health is worth it. Stay strong! 💝",
  "Small wins lead to big changes. Celebrate yourself! 🎉",
  "You're stronger than your PCOS. Keep pushing! 💪",
  "Consistency is key. You're building healthy habits! ✨",
  "Every healthy choice matters. Be proud of you! 👑",
  "Your future self will thank you today! 🌈",
  "You are capable of amazing things! 🌸",
];

export function MotivationCard() {
  const { currentWeight, targetWeight } = useDashboardStore();
  const today = new Date();
  const dayNumber = today.getDate() + today.getMonth() * 31;
  const motivation = MOTIVATIONS[dayNumber % MOTIVATIONS.length];

  const progress = ((currentWeight - targetWeight) / currentWeight * 100).toFixed(1);

  return (
    <DashboardCard title="Daily Motivation" icon="✨" delay={1.1}>
      <div className="space-y-4">
        <p className="text-lg font-semibold text-gray-900 italic">
          "{motivation}"
        </p>
        
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-4 rounded-lg">
          <p className="text-sm text-gray-700 font-medium mb-2">Progress</p>
          <p className="text-2xl font-bold text-pink-600">{progress}%</p>
          <p className="text-xs text-gray-600">towards your goal</p>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed">
          Focus on eating PCOS-friendly foods, staying hydrated, and moving your body. You&apos;re building sustainable habits for life! 💝
        </p>
      </div>
    </DashboardCard>
  );
}
