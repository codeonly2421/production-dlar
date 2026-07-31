-- CreateEnum
CREATE TYPE "AnnouncementAudience" AS ENUM ('ALL_USERS', 'SELECTED_USERS');

-- AlterTable
ALTER TABLE "Announcement" ADD COLUMN     "audience" "AnnouncementAudience" NOT NULL DEFAULT 'ALL_USERS';
