============================================
Features for REVIEW RATING

add table

model Feedback {
id String @id @default(cuid())

rating Int

recommendation Boolean

category FeedbackCategory

comment String?

createdAt DateTime @default(now())

userId String
user User @relation(fields: [userId], references: [id], onDelete: Cascade)

@@index([userId])
@@index([category])
@@index([createdAt])
}

========
adding that table below user table

example :

passwordResetTokens PasswordResetToken[]

feedbacks Feedback[]

========

adding also enum

enum FeedbackCategory {
DASHBOARD
SALES
EXPENSES
PURCHASES
PAYROLL
FILE_MANAGEMENT
REPORTS
PERFORMANCE
USER_INTERFACE
OTHER
}

adding this schema for preference if user is check the do not show again

model FeedbackPreference {
id String @id @default(cuid())

dontShowAgain Boolean @default(false)

userId String @unique
user User @relation(fields: [userId], references: [id], onDelete: Cascade)

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt
}

add this line in user model

feedbackPreference FeedbackPreference?

============================================
