import type { Stat } from "./types";
import { showPlaceholders } from "@/lib/env";

/**
 * Real numbers only. The Stats section is hidden while `realStats` is empty.
 * Example: { value: 140, suffix: "+", label: "Projects Delivered" }
 */
export const realStats: Stat[] = [];

const placeholderStats: Stat[] = [
  { value: 0, display: "[X]", suffix: "+", label: "Projects Delivered" },
  { value: 0, display: "[X]", suffix: "+", label: "Brands Served" },
  { value: 0, display: "[X]M", suffix: "+", label: "Views Generated" },
];

export const stats: Stat[] = realStats.length > 0 ? realStats : showPlaceholders ? placeholderStats : [];
