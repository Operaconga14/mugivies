"use client"

import { useState } from "react"
import { presignUpload } from "@/lib/actions/uploads"

export function useMediaUpload() {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function upload(file: File): Promise<string | null> {
    setUploading(true)
    setError(null)
    try {
      const res = await presignUpload(file.name, file.type)
      if (!res.ok) {
        setError(res.error)
        return null
      }
      const put = await fetch(res.uploadUrl, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      })
      if (!put.ok) {
        setError("Upload failed. Try again.")
        return null
      }
      return res.publicUrl
    } catch {
      setError("Upload failed. Try again.")
      return null
    } finally {
      setUploading(false)
    }
  }

  return { upload, uploading, error }
}
