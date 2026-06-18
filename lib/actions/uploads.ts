"use server"

import { requireUser } from "@/lib/auth"
import { createPresignedUpload, isUploadConfigured } from "@/lib/s3"

export type PresignResponse =
  | { ok: true; uploadUrl: string; publicUrl: string }
  | { ok: false; error: string }

/**
 * Returns a presigned S3 PUT URL so the browser can upload media directly.
 * Falls back gracefully when no bucket is configured.
 */
export async function presignUpload(
  fileName: string,
  contentType: string,
): Promise<PresignResponse> {
  const user = await requireUser()
  if (!isUploadConfigured()) {
    return {
      ok: false,
      error: "Media uploads are not configured. Add AWS_S3_BUCKET to enable them.",
    }
  }
  try {
    const { uploadUrl, publicUrl } = await createPresignedUpload(
      user.id,
      fileName,
      contentType,
    )
    return { ok: true, uploadUrl, publicUrl }
  } catch {
    return { ok: false, error: "Could not start the upload. Try again." }
  }
}
