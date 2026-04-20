"use client";

import { useQuery } from "@tanstack/react-query";

export function useTenant() {
  return useQuery({
    queryKey: ["tenant"],
    queryFn: async () => ({ id: "local", name: "Local Tenant" }),
  });
}
