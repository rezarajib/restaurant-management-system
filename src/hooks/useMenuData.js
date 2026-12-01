import { useJsonQuery } from "./useJsonQuery";

export function useMenuData() {
  return useJsonQuery("menuData", "/data/menu.json");
}