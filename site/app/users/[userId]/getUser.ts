import { cache } from "react";
import { notFound } from "next/navigation";

/**
 * Lấy user theo userId, có cache 60s và dedupe trong cùng request.
 */
export const getUser = cache(async (userId: string) => {
  const base = process.env.NEXT_URL ?? "http://localhost:3000";
  const res = await fetch(`${base}/api/users/${userId}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) notFound();
  const user = await res.json();
  if (!user?.id) notFound();
  return user;
});
