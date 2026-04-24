import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/profile/profile-form";

export default async function ProfilePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("display_name, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Error fetching profile:", error);
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Hồ sơ cá nhân</h1>
      <p className="text-gray-600 mb-8">Xem và chỉnh sửa thông tin profile của bạn.</p>

      <ProfileForm
        email={user.email || ""}
        initialDisplayName={profile?.display_name || ""}
        initialAvatarUrl={profile?.avatar_url || ""}
      />
    </main>
  );
}
