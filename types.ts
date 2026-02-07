
// Import React to ensure React namespace is available for ReactNode type
import React from 'react';

export interface SlideData {
  id: number;
  title: string;
  subtitle: string;
  quote: string;
  author: string;
  image: string;
  type: 'hero' | 'feature' | 'mockup' | 'analytics' | 'cta';
  accentColor: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}