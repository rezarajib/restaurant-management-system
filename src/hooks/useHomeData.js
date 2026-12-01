import { useJsonQuery } from "./useJsonQuery";

export function useHomeData() {
  return useJsonQuery("homeData", "/data/home.json");
}