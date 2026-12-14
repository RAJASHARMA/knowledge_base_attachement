CREATE TABLE "article_processing_jobs" (
    "id" BIGSERIAL NOT NULL,
    "article_id" BIGINT NOT NULL,
    "status" VARCHAR(20) NOT NULL,
    "word_count" INTEGER NOT NULL DEFAULT 0,
    "attachment_count" INTEGER NOT NULL DEFAULT 0,
    "error_message" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "started_at" TIMESTAMP(3),
    "completed_at" TIMESTAMP(3),
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "article_processing_jobs_pkey" PRIMARY KEY ("id")
);

ALTER TABLE "article_processing_jobs"
ADD CONSTRAINT "article_processing_jobs_status_check"
CHECK ("status" IN ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED'));

CREATE INDEX "article_processing_jobs_article_id_idx"
ON "article_processing_jobs"("article_id");

ALTER TABLE "article_processing_jobs"
ADD CONSTRAINT "article_processing_jobs_article_id_fkey"
FOREIGN KEY ("article_id") REFERENCES "articles"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
