/**
 * Login page.
 */

import type { Metadata } from "next";
import { LoginForm } from "@/features/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | TalkFriendly",
};

export default function LoginPage() {
  return <LoginForm />;
}
