import { type ClassValue, clsx } from 'clsx'        // ← clsx
import { twMerge } from 'tailwind-merge'           // ← tailwind-merge

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}