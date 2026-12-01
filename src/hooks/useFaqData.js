import { useJsonQuery } from "./useJsonQuery";

export function useFaqData() {
  return useJsonQuery("faqData", "/data/faq.json");
}