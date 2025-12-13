"use client";

import { usersTokenRefreshCreateMutation } from "@/services/openapi-ts/@tanstack/react-query.gen";
import { useMutation } from "@tanstack/react-query";
import React from "react";
import { getAuthTokens, setAuthTokens } from "../utils/tokens";
import { useRouter } from "next/navigation";
import { refreshAccessToken } from "../utils";
import { usersTokenRefreshCreate } from "@/services/openapi-ts";

export const useAuthHeaders = () => {
	const [headers, setHeaders] = React.useState({});
	const router = useRouter();

	React.useEffect(() => {
		const tokens = getAuthTokens();
		if (!tokens) {
			router.push("/login/");
		} else {
			setHeaders({
				Authorization: `Bearer ${tokens.access}`,
			});
		}
	}, []);

	return headers;
};

export const useRefreshAccessToken = () => {
	const refreshAccessMutation = useMutation({
		...usersTokenRefreshCreateMutation(),
	});
	const router = useRouter();

	React.useEffect(() => {
		const tokens = getAuthTokens();
		if (!tokens) {
			router.push("/login/");
		} else {
			refreshAccessMutation.mutateAsync({
				body: {
					access: tokens.access,
					refresh: tokens.refresh,
				},
			});
		}
	});
};

export const handleErorr = async (e: any) => {
	console.log("EEEE", e);
	if (e.code === "token_not_valid") {
		if (typeof window !== undefined) {
			const tokens = getAuthTokens();
			const res = await usersTokenRefreshCreate({
				body: { refresh: tokens?.refresh ?? "", access: tokens?.access ?? "" },
			});
			console.log(res.data);
			if (res.data) setAuthTokens(res.data);
		}
	}
};
