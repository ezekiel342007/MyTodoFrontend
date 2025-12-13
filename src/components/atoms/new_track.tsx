import { Input } from "@/components/ui/input";
import { Label } from "../ui/label";
import { Dispatch, SetStateAction, useState } from "react";
import { Button } from "../ui/button";
import { useMutation } from "@tanstack/react-query";
import { apiV1TracksCreateCreateMutation } from "@/services/openapi-ts/@tanstack/react-query.gen";
import { handleErorr, useAuthHeaders } from "@/lib/hooks/use-auth-token";

interface NewTrackProps {
	setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function NewTrack({ setOpen }: NewTrackProps) {
	const [trackName, setTrackName] = useState<string>("");
	const headers = useAuthHeaders();

	const newTrackMutation = useMutation({
		...apiV1TracksCreateCreateMutation({ headers }),
		onError: handleErorr,
	});

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		newTrackMutation.mutateAsync({ body: { name: trackName } });
		// console.log("error ===========================> ", newTrackMutation.error);
	};

	return (
		<>
			<div
				onClick={() => setOpen(false)}
				className="w-full h-full flex justify-center items-center bg-black/50 fixed top-0 right-0"
			>
				<form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
					<div className="m-4 p-4 flex z-10 flex-col bg-white rounded-2xl gap-4">
						<div>
							<Label className="mb-2" htmlFor="trackName">
								Track Name
							</Label>
							<Input
								value={trackName}
								onChange={(e) => setTrackName(e.target.value)}
								name="trackName"
								type="text"
								required
							/>
						</div>
						<Button type="submit">
							{newTrackMutation.isPending ? "Creating..." : "Create"}
						</Button>
					</div>
				</form>
			</div>
		</>
	);
}
