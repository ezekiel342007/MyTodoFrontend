"use client";

import { FormEvent, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import BackButton from "@/components/atoms/back-button";
import IxUserProfile from "@/components/icons/ix-user-profile";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@radix-ui/react-popover";
import LetsIconsDateTodayDuotoneLine from "@/components/icons/lets-icon-date-today-duotone-line";
import CarbonCheckbox from "@/components/icons/carbon-checkbox";
import { FamiconsCheckboxOutline } from "@/components/icons/famicons-checkbox-outline";
import { useMutation } from "@tanstack/react-query";
import { apiV1TracksTasksCreateMutation } from "@/services/openapi-ts/@tanstack/react-query.gen";
import { handleErorr, useAuthHeaders } from "@/lib/hooks/use-auth-token";
import { useParams, useRouter } from "next/navigation";

export type CategoryType = "Home" | "Work" | "Fun";

export default function Page() {
	const params = useParams();
	const { trackId } = params;

	const [dateOpen, setDateOpen] = useState<boolean>(false);
	const [important, setImportant] = useState<boolean>(false);
	const [date, setDate] = useState<Date>(new Date());
	const [name, setName] = useState<string>("");
	const [category, setCategory] = useState<CategoryType>("Work");

	const authHeaders = useAuthHeaders();
	const newTaskMutation = useMutation({
		...apiV1TracksTasksCreateMutation({
			headers: authHeaders,
		}),
		onError: handleErorr,
	});

	const options = {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		timeZone: "UTC",
	};
	const formatter = new Intl.DateTimeFormat("en-CA", options);

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		newTaskMutation.mutateAsync({
			body: {
				title: name,
				important: important,
				date: formatter.format(date),
				category: category,
			},

			path: { track_pk: trackId as string },
		});
	};

	if (newTaskMutation.isSuccess) {
		const router = useRouter();
		router.back();
	}

	return (
		<form onSubmit={handleSubmit} className="bg-gray-200 h-screen">
			<div>
				<div className="bg-blue-900 flex flex-col gap-6 pt-10 h-60 lg:px-50 text-gray-100 rounded-br-[170px] p-4 max-w-full">
					<div className="flex justify-between">
						<div className="flex gap-3 flex-row">
							<IxUserProfile color="#fff" size={40} />
						</div>
						<div className="mr-5">
							<BackButton />
						</div>
					</div>
					<div className="mt-5">
						<input
							required
							className="w-50 text-4xl border-none focus:ring-0 focus:outline-none"
							type="text"
							placeholder="New Task"
							onChange={(e) => setName(e.target.value)}
						/>
					</div>
				</div>
			</div>
			<div className="p-4 pt-10 text-sm text-gray-600 bg flex flex-col lg:px-50 gap-6">
				<textarea
					className="bg-white h-40 rounded-2xl p-2"
					placeholder="Add a description..."
				></textarea>

				<select
					value={category}
					onChange={(e) => setCategory(e.target.value as CategoryType)}
					className="bg-white p-4 appearance-none rounded-xl"
					id="categoryList"
				>
					<option className="flex justify-between flex-row" value="">
						Category
					</option>
					<option value="Work">Work</option>
					<option value="Fun">Fun</option>
					<option value="Home">Home</option>
				</select>

				<Popover open={dateOpen} onOpenChange={setDateOpen}>
					<PopoverTrigger asChild className="flex justify-between flex-row">
						<div className="bg-white p-4 rounded-xl">
							{date ? date.toLocaleDateString() : "Date"}
							<LetsIconsDateTodayDuotoneLine size={20} color="#000" />
						</div>
					</PopoverTrigger>
					<PopoverContent>
						<Calendar
							mode="single"
							selected={date}
							captionLayout="dropdown"
							onSelect={(date) => {
								if (date) {
									setDate(date);
									setDateOpen(false);
								}
							}}
						></Calendar>
					</PopoverContent>
				</Popover>

				<div
					className="bg-white flex flex-row justify-between p-4 rounded-xl"
					onClick={() => {
						setImportant(!important);
					}}
				>
					Important
					{important ? (
						<FamiconsCheckboxOutline color="#000" size={20} />
					) : (
						<CarbonCheckbox color="#000" size={20} />
					)}
				</div>

				<div className="flex flex-row justify-center">
					<button
						type="submit"
						className="p-4 rounded-full text-2xl bg-blue-900 text-white w-30"
					>
						{newTaskMutation.isPending ? "Adding..." : "Add"}
					</button>
				</div>
			</div>
		</form>
	);
}
