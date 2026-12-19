import { queryOptions, useQuery } from "@tanstack/react-query";
import { getAccounts } from "../services/accounts.service";

export const accountKeys = {
  all: ["users"] as const,
};

export function accountsQueryOptions() {
  return queryOptions({
    queryKey: accountKeys.all,
    queryFn: getAccounts,
  });
}

export function useAccounts() {
  return useQuery(accountsQueryOptions());
}
