"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import BackButton from "@/components/atoms/back-button";
import PajamasHamburger from "@/components/icons/pajamas-hamburger";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { usersRegisterCreateMutation } from "@/services/openapi-ts/@tanstack/react-query.gen";

export default function Page() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [username, setUsername] = useState<string>("");

  const signUpMutation = useMutation({ ...usersRegisterCreateMutation() });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    signUpMutation.mutateAsync({ body: { email, password, username } });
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
              <Label htmlFor="username">Username</Label>
              <Input
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                name="username"
                type="text"
              />
            </div>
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
              {signUpMutation.isPending ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}
