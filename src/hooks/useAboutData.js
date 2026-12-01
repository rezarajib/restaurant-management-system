import { useJsonQuery } from "./useJsonQuery";

export function useAboutData() {
  return useJsonQuery("aboutData", "/data/about.json");
}