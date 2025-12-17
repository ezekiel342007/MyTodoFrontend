"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import TodoSlot from "@/components/atoms/todo-slot";
import { useAuth } from "@/components/auth-context";
import IxUserProfile from "@/components/icons/ix-user-profile";
import LineMdHome from "@/components/icons/home";
import { useQuery } from "@tanstack/react-query";
import { apiV1TracksTasksListOptions } from "@/services/openapi-ts/@tanstack/react-query.gen";
import { LineMdLoadingLoop } from "@/components/icons/loading-loop";
import { useAuthHeaders } from "@/lib/hooks/use-auth-token";

export default function Page() {
	const params = useParams();
	const { trackId } = params;
	const { isAuthenticated } = useAuth();

	const authHeaders = useAuthHeaders();

	const { data, isFetching } = useQuery({
		...apiV1TracksTasksListOptions({
			headers: authHeaders,
			path: { track_pk: trackId as string },
		}),
	});

	return (
		<div className="bg-gray-200 h-screen">
			<div className="bg-blue-900  lg:px-50 flex flex-col gap-6 pt-10 h-60 text-gray-100 rounded-br-[170px] p-4 max-w-full">
				<div className="w-full flex flex-row justify-between">
					<Link href={"/"}>
						<LineMdHome color="#fff" size={40} />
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
				<div>
					<h1 className="text-3xl font-semibold">Today: 17 October</h1>
					<p>1 of 6 items</p>
				</div>
			</div>
			<div className="mt-5 lg:px-50 p-4">
				<Link href={`${trackId}/new_task/`}>
					<TodoSlot
						id=""
						addItem={true}
						done={false}
						important={false}
						title=""
						date=""
						category=""
						trackId=""
					/>
				</Link>
				{isFetching ? (
					<div className="w-screen flex flex-row justify-center items-center h-screen scroll-auto">
						<LineMdLoadingLoop size={72} />
					</div>
				) : (
					data?.map((element) => {
						return (
							<TodoSlot
								id={element.id}
								key={element.title}
								done={element.done}
								important={element.important}
								addItem={false}
								title={element.title}
								date={element.date}
								category={element.category}
								trackId={trackId as string}
							/>
						);
					})
				)}
			</div>
		</div>
	);
}
