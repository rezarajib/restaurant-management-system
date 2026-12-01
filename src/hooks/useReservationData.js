import { useJsonQuery } from "./useJsonQuery";

export function useReservationData() {
  return useJsonQuery("reservationData", "/data/reservation.json");
}