"use client";

import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import BackButton from "@/components/atoms/back-button";
import PajamasHamburger from "@/components/icons/pajamas-hamburger";
import { useMutation } from "@tanstack/react-query";
import { usersTokenCreateMutation } from "@/services/openapi-ts/@tanstack/react-query.gen";
import { setAuthTokens } from "@/lib/utils/tokens";

export default function Page() {
	const [email, setEmail] = useState<string>("");
	const [password, setPassword] = useState<string>("");

	const loginMutation = useMutation({ ...usersTokenCreateMutation() });

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		loginMutation.mutateAsync({ body: { email, password } }).then((res) => {
			setAuthTokens({ refresh: res.refresh, access: res.access });
		});
	};

	return (
		<>
			<div className="flex bg-gray-200 w-full justify-center fixed h-full">
				<div className="bg-blue-900 h-[50%] flex justify-between p-10 w-full">
					<Link href={"/"}>
						<PajamasHamburger color="#fff" size={40} />
					</Link>

					<div className="mr-5">
						<BackButton />
					</div>
				</div>
				<div className="rounded-2xl top-50 absolute bg-white p-4">
					<form className="flex flex-col gap-5" onSubmit={handleSubmit}>
						<div className="flex flex-col gap-2">
							<Label htmlFor="email">Email</Label>
							<Input
								required
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								name="email"
								type="email"
							/>
						</div>
						<div className="flex flex-col gap-2">
							<Label htmlFor="password">Password</Label>
							<Input
								required
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								name="password"
								type="password"
							/>
						</div>
						<Button type="submit">
							{loginMutation.isPending ? "Submitting..." : "Submit"}
						</Button>
					</form>
					<div className="mt-2">
						Not registered? <Link href={"/sign_up"}>Sign Up</Link>
					</div>
				</div>
			</div>
		</>
	);
}
