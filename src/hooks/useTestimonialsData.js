import { useJsonQuery } from "./useJsonQuery";

export function useTestimonialsData() {
  return useJsonQuery("/data/testimonials.json", ["testimonials"]);
}