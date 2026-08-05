import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchInput({ value, onChange, placeholder = 'Search...', className }: SearchInputProps) {
  const [localValue, setLocalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      onChange(newValue);
    }, 300);
  };

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <motion.div 
      className={cn(
        "relative flex items-center bg-[#0F172A] border rounded-lg transition-colors overflow-hidden",
        isFocused ? "border-indigo-500/50 ring-1 ring-indigo-500/20" : "border-white/10 hover:border-white/20",
        className
      )}
      animate={{ width: isFocused ? '100%' : '100%' }} // You could animate absolute widths if desired
    >
      <Search className="absolute left-3 text-gray-500 w-4 h-4" />
      <input
        type="text"
        value={localValue}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="w-full bg-transparent border-none py-2 pl-9 pr-8 text-sm text-white placeholder:text-gray-500 focus:outline-none"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-2 p-1 rounded-md text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </motion.div>
  );
}
