import { useJsonQuery } from "./useJsonQuery";

export function useNavbarData() {
  return useJsonQuery("navbarData", "/data/navbar.json");
}