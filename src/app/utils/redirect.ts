"use server";

import { signIn } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function handleRedirect() {
  return redirect("/dashboard");
}

export async function handleLogin() {
  await signIn("github", {
    redirectTo: "/dashboard",
  });
}
