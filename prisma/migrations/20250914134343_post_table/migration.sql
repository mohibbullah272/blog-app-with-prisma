-- CreateTable
CREATE TABLE "public"."Posts" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "thumbnil" TEXT,
    "authorId" INTEGER NOT NULL,
    "tags" TEXT[],

    CONSTRAINT "Posts_pkey" PRIMARY KEY ("id")
);
