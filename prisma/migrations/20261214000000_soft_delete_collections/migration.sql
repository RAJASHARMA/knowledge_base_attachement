ALTER TABLE "collections"
ADD COLUMN "deleted_at" TIMESTAMP(3);

CREATE INDEX "collections_user_id_deleted_at_idx"
ON "collections"("user_id", "deleted_at");
