import { useQuery } from "@tanstack/react-query";
import { getDoctors } from "../api/doctorsApi.ts";

export function useDoctors() {
  return useQuery({
    queryKey: ["doctors"],
    queryFn: ({ signal }) => getDoctors(signal),
  });
}
