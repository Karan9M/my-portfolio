"use client";

import { CliInterface } from "@/components/cli-interface";
import { useRouter } from "next/navigation";

export default function CliPage() {
  const router = useRouter();

  return <CliInterface onGuiCommand={() => router.push("/")} />;
}
