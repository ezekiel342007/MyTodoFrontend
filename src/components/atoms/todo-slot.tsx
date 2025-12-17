"use client";

import { useState } from "react";
import { categoryMap } from "@/lib/types";
import IconParkOutlineAdd from "../icons/icon-park-outline-add";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { apiV1TracksTasksPartialUpdateMutation } from "@/services/openapi-ts/@tanstack/react-query.gen";
import { useAuthHeaders } from "@/lib/hooks/use-auth-token";

export interface TodoSlotProps {
	title: string;
	date: string | undefined;
	category: string | undefined;
	addItem: boolean;
	important: boolean | undefined;
	done: boolean | undefined;
	id: string;
	trackId: string;
}

export default function TodoSlot({
	title,
	date,
	done,
	category,
	addItem,
	important,
	id,
	trackId,
}: TodoSlotProps) {
	const categoryColor: string = categoryMap[category];
	const [isDone, setIsDone] = useState<boolean | undefined>(done);
	const router = useRouter();

	const authHeaders = useAuthHeaders();

	const tickTodoMutation = useMutation({
		...apiV1TracksTasksPartialUpdateMutation({ headers: authHeaders }),
	});

	const handleTick = () => {
		tickTodoMutation.mutateAsync({
			body: { done: true },
			path: { track_pk: trackId, id: id },
		});
	};

	if (addItem)
		return (
			<div className="p-2 flex flex-row justify-between w-full">
				<div className="text-sm text-gray-400">
					<h2 className="font-semibold text-lg">Add a new item...</h2>
					<p>Date and time</p>
					<p>Category</p>
				</div>
				<div className="flex flex-col justify-center">
					<IconParkOutlineAdd color="#99a1af" size={50} />
				</div>
			</div>
		);

	return (
		<div
			onClick={() => {
				setIsDone(true);
				handleTick();
			}}
			className="p-2 flex flex-row justify-between w-full"
		>
			<div className="text-sm text-gray-600">
				<h2 className="font-semibold text-lg text-gray-800">{title}</h2>
				<p>{date}</p>
				<div className="flex flex-row gap-2">
					<p style={{ color: categoryColor }}>{category}</p>
					{important ? <p className="text-red-400">Important</p> : ""}
				</div>
			</div>
			<div className="flex flex-col justify-center">
				<input
					type="checkbox"
					checked={isDone}
					className="h-6 border-blue-600 border-8 w-6 text-8xl"
				/>
			</div>
		</div>
	);
}
