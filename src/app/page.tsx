"use client";

import Link from "next/link";
import { useState } from "react";
import NewTrack from "@/components/atoms/new_track";
import TrackSlot from "@/components/molecules/track-slot";
import { useAuth } from "@/components/auth-context";
import IxUserProfile from "@/components/icons/ix-user-profile";
import IconParkOutlineAdd from "@/components/icons/icon-park-outline-add";
import PajamasHamburger from "@/components/icons/pajamas-hamburger";
import { useQuery } from "@tanstack/react-query";
import { apiV1TracksListOptions } from "@/services/openapi-ts/@tanstack/react-query.gen";
import { LineMdLoadingLoop } from "@/components/icons/loading-loop";
import { useAuthHeaders } from "@/lib/hooks/use-auth-token";

export default function Home() {
	const { isAuthenticated } = useAuth();
	const [newTrackOpen, setNewTrackOpen] = useState<boolean>(false);

	const authHeaders = useAuthHeaders();
	const { data, isFetching, error } = useQuery({
		...apiV1TracksListOptions({ headers: authHeaders }),
	});
	console.log(error?.name);

	return (
		<div className="bg-gray-200 h-full flex flex-col gap-6">
			<div>
				<div className="bg-blue-900 flex flex-col gap-6 pt-10 h-60 text-gray-100 rounded-br-[170px] p-4 max-w-full">
					<div className="flex flex-row gap-6">
						<div className="w-full flex flex-row justify-between">
							<Link href={"/"}>
								<PajamasHamburger color="#fff" size={40} />
							</Link>
							<div className="mr-5">
								{isAuthenticated ? (
									<IxUserProfile color="#fff" size={40} />
								) : (
									<Link href={"/login"}>
										<IxUserProfile color="#fff" size={40} />
									</Link>
								)}
							</div>
						</div>
					</div>
					<div className="mt-5">
						<h1 className="text-3xl font-semibold">My Todo</h1>
					</div>
				</div>
			</div>
			<div className="mt-3 p-4">
				<h2 className="text-2xl font-semibold">Tracks</h2>
				<button
					className="w-full"
					onClick={() => {
						setNewTrackOpen(!newTrackOpen);
					}}
				>
					<div className="bg-white mt-4 rounded-2xl flex flex-row justify-between px-4 p-2">
						<div className="flex flex-col justify-center">
							<h2 className="font-semibold text-gray-400">Add a new list...</h2>
						</div>
						<div className="flex flex-col justify-center">
							<IconParkOutlineAdd size={50} color="#99a1af" />
						</div>
					</div>
				</button>
				{newTrackOpen ? <NewTrack setOpen={setNewTrackOpen} /> : <div></div>}
				{isFetching ? (
					<div className="h-screen flex justify-center items-center">
						<LineMdLoadingLoop size={72} />
					</div>
				) : (
					<div className="mt-4 flex flex-col gap-4">
						{data?.map((track) => {
							return (
								<Link key={track.id} href={`tracks/${track.id}`}>
									<TrackSlot
										title={track.name}
										itemCount={4}
										color={"#ce42f5"}
									/>
								</Link>
							);
						})}
					</div>
				)}
			</div>
		</div>
	);
}
