-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('Admin', 'User');

-- CreateEnum
CREATE TYPE "public"."UserStatus" AS ENUM ('Active', 'Inactive', 'Blocked');

-- CreateTable
CREATE TABLE "public"."Users" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "role" "public"."Role" NOT NULL DEFAULT 'User',
    "status" "public"."UserStatus" NOT NULL DEFAULT 'Active',
    "photo" TEXT,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);
