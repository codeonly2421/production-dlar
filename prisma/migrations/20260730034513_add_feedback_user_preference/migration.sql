-- CreateTable
CREATE TABLE "FeedbackPreference" (
    "id" TEXT NOT NULL,
    "dontShowAgain" BOOLEAN NOT NULL DEFAULT false,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FeedbackPreference_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "FeedbackPreference_userId_key" ON "FeedbackPreference"("userId");

-- AddForeignKey
ALTER TABLE "FeedbackPreference" ADD CONSTRAINT "FeedbackPreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
