/*
  Warnings:

  - You are about to drop the `UserAgreement` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "UserAgreement" DROP CONSTRAINT "UserAgreement_userId_fkey";

-- DropTable
DROP TABLE "UserAgreement";
