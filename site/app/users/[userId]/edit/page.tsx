import Link from "next/link";
import { getUser } from "../getUser";
import EditUserForm from "./EditUserForm";

export default async function EditUserPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const user = await getUser(userId);

  return (
    <div className="p-6 max-w-xl mx-auto">
      <Link
        href={`/users/${userId}`}
        className="text-blue-600 dark:text-blue-400 hover:underline text-sm mb-4 inline-block"
      >
        ← Về user
      </Link>
      <h1 className="text-xl font-semibold mb-4">Chỉnh sửa user</h1>
      <EditUserForm user={user} userId={userId} />
    </div>
  );
}
