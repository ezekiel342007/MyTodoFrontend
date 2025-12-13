import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { TokenPair, User } from "./types";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export async function getUser(accessToken: string): Promise<User | undefined> {
	try {
		const res = fetch(`${process.env.NEXT_PUBLIC_CURRENT_USER}`, {
			method: "GET",
			headers: {
				Authorization: `Bearer ${accessToken}`,
				"Content-Type": "application/json",
			},
		});
		const response = await res;
		return response.json();
	} catch (error) {
		console.error("Error -------->>>>>>>", error);
	}
}

export async function refreshAccessToken(
	refreshToken: string | undefined,
): Promise<string> {
	try {
		const response = fetch(
			`${process.env.NEXT_PUBLIC_REFRESH_TOKEN_ENDPOINT}`,
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${refreshToken}`,
					"Content-Type": "application/json",
				},
			},
		);

		const res = await response;
		if (!res.ok) {
			console.error("Error ------>>>>>>> ", res.json());
		}
		return res.json();
	} catch (error) {
		console.error("Error -------->>>>>>>", error);
		return "";
	}
}
