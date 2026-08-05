import React from 'react';

interface EmptyStateProps {
  icon?: any;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  const renderIcon = () => {
    if (!Icon) return null;
    if (React.isValidElement(Icon)) {
      return Icon;
    }
    if (typeof Icon === 'function' || typeof Icon === 'object') {
      const Component = Icon;
      return <Component className="w-8 h-8 text-gray-400" />;
    }
    return null;
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-[#1E293B] rounded-xl border border-white/5">
      {Icon && (
        <div className="p-4 bg-white/5 rounded-full mb-4">
          {renderIcon()}
        </div>
      )}
      <h3 className="text-lg font-medium text-white mb-2">{title}</h3>
      {description && <p className="text-gray-400 max-w-sm mb-6">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
}
