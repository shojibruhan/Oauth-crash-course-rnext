"use server";

import { signIn, signOut } from "@/auth";

export async function doSignOut() {
  await signOut();
}

export async function doSignInGoogle() {
  await signIn("google", { callbackUrl: "http://localhost:3000" });
}
export async function doSignInGitHub() {
  await signIn("github", { callbackUrl: "http://localhost:3000" });
}

export async function login(formData) {
  try {
    const res = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });
    return res;
  } catch (err) {
    throw err;
  }
}
