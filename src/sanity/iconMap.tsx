import {
  GraduationCap,
  BookOpen,
  FileEdit,
  Search,
  MessageSquare,
  Target,
  Heart,
  Users,
  Award,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

// Map icon names from Sanity to Lucide React components
export const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  BookOpen,
  FileEdit,
  Search,
  MessageSquare,
  Target,
  Heart,
  Users,
  Award,
  Sparkles,
}

// Helper function to get icon component by name
export const getIcon = (iconName: string): LucideIcon => {
  return iconMap[iconName] || GraduationCap // Default to GraduationCap if not found
}
