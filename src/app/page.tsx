import { redirect } from "next/navigation";

export default function Home() {
  console.log("[root] redirecting to /dashboard");
  redirect("/dashboard");
}
