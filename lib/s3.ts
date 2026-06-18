import "server-only"
import { S3Client } from "@aws-sdk/client-s3"
import { PutObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { awsCredentialsProvider } from "@vercel/functions/oidc"
import { nanoid } from "nanoid"

/**
 * S3 client using the same OIDC role as the database.
 * Configure AWS_S3_BUCKET in the project environment to enable uploads.
 */
const region = process.env.AWS_REGION
const bucket = process.env.AWS_S3_BUCKET

const s3 = new S3Client({
  region,
  credentials: awsCredentialsProvider({
    roleArn: process.env.AWS_ROLE_ARN!,
    clientConfig: { region },
  }),
})

export function isUploadConfigured() {
  return Boolean(bucket && region && process.env.AWS_ROLE_ARN)
}

export type PresignResult = {
  uploadUrl: string
  publicUrl: string
  key: string
}

/**
 * Generate a presigned PUT URL so the browser can upload directly to S3.
 * Keeps large media off the server and is the standard scalable pattern.
 */
export async function createPresignedUpload(
  userId: string,
  fileName: string,
  contentType: string,
): Promise<PresignResult> {
  if (!bucket) throw new Error("AWS_S3_BUCKET is not configured")

  const ext = fileName.includes(".") ? fileName.split(".").pop() : "bin"
  const key = `uploads/${userId}/${nanoid()}.${ext}`

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType,
  })

  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 60 })
  const publicUrl = `https://${bucket}.s3.${region}.amazonaws.com/${key}`

  return { uploadUrl, publicUrl, key }
}
