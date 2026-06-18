import { useQuery } from "@tanstack/react-query";
import { userAddressDetailsApi } from "../apis/apiFunctions";

export const userAddressDetailsQueryKey = (id) => ["userAddressDetails", id];

export function useUserAddressDetails(id) {
	return useQuery({
		queryKey: userAddressDetailsQueryKey(id),
		queryFn: () => userAddressDetailsApi(id),
		enabled: Boolean(id),
		staleTime: 5 * 60 * 1000,
	});
}
