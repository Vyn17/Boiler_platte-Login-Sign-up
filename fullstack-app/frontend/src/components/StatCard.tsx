import React from 'react';
import { IconType } from 'react-icons';

type StatCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: IconType;
};

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle, icon: Icon }) => {
  return (
    <div className="rounded-2xl bg-white shadow-sm border border-gray-100 p-5 hover:shadow-md transition">
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white">
            <Icon size={20} />
          </div>
        )}
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-semibold">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
