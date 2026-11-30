CREATE TYPE "AcademyRole" AS ENUM ('OWNER', 'INSTRUCTOR', 'STUDENT', 'GUARDIAN');

CREATE TABLE "Academy" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    CONSTRAINT "Academy_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Identity" (
    "id" UUID NOT NULL,
    "issuer" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    CONSTRAINT "Identity_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "Identity_issuer_subject_key" UNIQUE ("issuer", "subject")
);

CREATE TABLE "Membership" (
    "academyId" UUID NOT NULL,
    "identityId" UUID NOT NULL,
    "role" "AcademyRole" NOT NULL,
    CONSTRAINT "Membership_pkey" PRIMARY KEY ("academyId", "identityId"),
    CONSTRAINT "Membership_academyId_fkey" FOREIGN KEY ("academyId") REFERENCES "Academy"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Membership_identityId_fkey" FOREIGN KEY ("identityId") REFERENCES "Identity"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "Membership_identityId_idx" ON "Membership"("identityId");
