import { useJsonQuery } from "./useJsonQuery";

export function useChefSpecialData() {
  return useJsonQuery("chefSpecialData", "/data/chef-special.json");
}