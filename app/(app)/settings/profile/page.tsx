import { redirect } from "next/navigation"
import { requireUser } from "@/lib/auth"
import { getMyProfile } from "@/lib/data/profiles"
import { PageHeader } from "@/components/app/page-header"
import { ProfileEditForm } from "@/components/profile/profile-edit-form"

export const dynamic = "force-dynamic"

export default async function EditProfilePage() {
  const user = await requireUser()
  const profile = await getMyProfile(user.id)
  if (!profile) redirect("/feed")

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-6">
      <PageHeader title="Edit profile" description="Update how the community sees you." />
      <div className="mt-6">
        <ProfileEditForm profile={profile} />
      </div>
    </div>
  )
}
