import { useJsonQuery } from "./useJsonQuery";

export function useFooterData() {
  return useJsonQuery("footerData", "/data/footer.json");
}