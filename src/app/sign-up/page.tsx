import type { Metadata } from "next";
import { pageMetadata } from "@/config/seo";
import { AuthPage } from "@/features/auth/components/auth-page";

export const metadata: Metadata = pageMetadata({
  title: "Create your free account",
  description: "Sign up free with email, Google or GitHub to save your progress, take the weekly quizzes and get your projects reviewed.",
  path: "/sign-up",
});

export default function SignUpPage({ searchParams }: PageProps<"/sign-up">) {
  return <AuthPage mode="sign-up" searchParams={searchParams} />;
}
