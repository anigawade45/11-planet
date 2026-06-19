import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  return dateStr.substring(0, 10);
}

export function getUserInitials(name) {
  if (!name) return 'U';
  const cleanName = name.trim();
  if (!cleanName) return 'U';
  const parts = cleanName.split(/\s+/);
  return parts.map(part => part[0] || '').join('').toUpperCase().substring(0, 2);
}


