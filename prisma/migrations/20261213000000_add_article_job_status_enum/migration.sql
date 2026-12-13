CREATE TYPE "ArticleJobStatus" AS ENUM ('PENDING', 'PROCESSING', 'COMPLETED', 'FAILED');

ALTER TABLE "article_processing_jobs"
DROP CONSTRAINT IF EXISTS "article_processing_jobs_status_check";

ALTER TABLE "article_processing_jobs"
ALTER COLUMN "status" DROP DEFAULT;

ALTER TABLE "article_processing_jobs"
ALTER COLUMN "status" TYPE "ArticleJobStatus"
USING ("status"::text::"ArticleJobStatus");

ALTER TABLE "article_processing_jobs"
ALTER COLUMN "status" SET DEFAULT 'PENDING';

DROP INDEX IF EXISTS "article_processing_jobs_article_id_idx";

CREATE INDEX "article_processing_jobs_article_id_status_idx"
ON "article_processing_jobs"("article_id", "status");
