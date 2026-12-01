import { useQuery } from "@tanstack/react-query";

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  return res.json();
}

export function useJsonQuery(key, url) {
  return useQuery({
    queryKey: [key],
    queryFn: () => fetchJson(url),
    staleTime: 1000 * 60 * 5,
  });
}