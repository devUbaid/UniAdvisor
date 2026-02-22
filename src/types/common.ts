/**
 * Common TypeScript Types & Interfaces
 * Shared types used across the application
 */

import { ReactNode } from "react";

// API Response Types
export interface ApiResponse<T> {
  data: T;
  error?: string;
  message?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: unknown;
}

// Common Component Props
export interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "outline";
  className?: string;
}

export interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  text?: string;
  className?: string;
}

export interface ErrorMessageProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

// Card Component Props
export interface CardProps {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  link?: string;
  className?: string;
  children?: ReactNode;
}

// Image Types
export interface ImageData {
  url: string;
  alt?: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
}

// Gallery Types
export interface GalleryFilter {
  category: string;
  label: string;
  count?: number;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface NewsletterFormData {
  email: string;
  name?: string;
}

// Navigation Types
export interface NavLink {
  path: string;
  label: string;
  external?: boolean;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon?: ReactNode;
}

// Statistics Types
export interface Statistic {
  value: string;
  label: string;
  icon?: ReactNode;
}

// Service Types (Enhanced from existing)
export interface ServiceFeature {
  title: string;
  description: string;
  icon?: string;
}

// Team Member Types (Enhanced from existing)
export interface TeamMember {
  _id: string;
  name: string;
  position: string;
  bio?: string;
  image?: SanityImage;
  email?: string;
  phone?: string;
  socialLinks?: SocialLink[];
}

// Value Types (Enhanced from existing)
export interface CoreValue {
  _id: string;
  title: string;
  description: string;
  icon?: string;
}

// Animation Types
export interface AnimationVariant {
  initial: Record<string, unknown>;
  animate: Record<string, unknown>;
  exit: Record<string, unknown>;
}

// Query Options
export interface QueryOptions {
  staleTime?: number;
  refetchOnWindowFocus?: boolean;
  retry?: number | boolean;
  enabled?: boolean;
}

// Pagination Types
export interface Pagination {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: Pagination;
}

// Filter & Sort Types
export interface FilterOptions {
  category?: string;
  search?: string;
  tags?: string[];
}

export interface SortOptions {
  field: string;
  order: "asc" | "desc";
}

// Utility Types
export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };
export type WithOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
