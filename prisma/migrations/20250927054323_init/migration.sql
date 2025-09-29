-- CreateTable
CREATE TABLE "public"."RoomHistory" (
    "id" SERIAL NOT NULL,
    "oldStatus" "public"."RoomStatus" NOT NULL,
    "newStatus" "public"."RoomStatus" NOT NULL,
    "changedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "roomId" INTEGER NOT NULL,
    "changedBy" INTEGER,

    CONSTRAINT "RoomHistory_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."RoomHistory" ADD CONSTRAINT "RoomHistory_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "public"."Room"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."RoomHistory" ADD CONSTRAINT "RoomHistory_changedBy_fkey" FOREIGN KEY ("changedBy") REFERENCES "public"."User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
