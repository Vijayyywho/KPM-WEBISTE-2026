
import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  icon: React.ReactNode;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  content: string;
  avatarUrl: string;
}

export enum MarketingToolType {
  STRATEGY = 'STRATEGY',
  AD_COPY = 'AD_COPY',
  SEO_KEYWORDS = 'SEO_KEYWORDS'
}
