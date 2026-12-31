-- AlterTable
ALTER TABLE "user" ADD COLUMN     "accountType" TEXT NOT NULL DEFAULT 'music_lover',
ALTER COLUMN "role" SET DEFAULT 'user';
