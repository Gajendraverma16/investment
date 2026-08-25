"use client";

import { useState } from 'react';
import { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

interface PremiumAccordionProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function PremiumAccordion({
  title,
  children,
  defaultOpen = false,
}: PremiumAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white hover:bg-stone transition-colors"
      >
        <span className="font-semibold text-text-dark">{title}</span>
        <ChevronDown
          className={`w-5 h-5 text-text-muted transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="p-4 border-t border-border bg-ivory">
          {children}
        </div>
      </div>
    </div>
  );
}
