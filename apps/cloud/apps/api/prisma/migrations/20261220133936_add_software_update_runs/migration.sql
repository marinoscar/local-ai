-- CreateTable
CREATE TABLE "software_update_runs" (
    "id" UUID NOT NULL,
    "status" TEXT NOT NULL,
    "phase" TEXT,
    "requested_by_id" UUID,
    "credential_kind" TEXT NOT NULL,
    "ref" TEXT,
    "app_version" TEXT,
    "no_version_bump" BOOLEAN NOT NULL DEFAULT false,
    "options" JSONB NOT NULL DEFAULT '{}',
    "backup_first" BOOLEAN NOT NULL DEFAULT true,
    "backup_run_id" UUID,
    "job_id" UUID,
    "from_version" TEXT,
    "from_sha" TEXT,
    "to_version" TEXT,
    "to_sha" TEXT,
    "changed" BOOLEAN,
    "steps" JSONB NOT NULL DEFAULT '[]',
    "current_step_id" TEXT,
    "progress" TEXT,
    "last_event_seq" INTEGER NOT NULL DEFAULT 0,
    "last_error" JSONB,
    "rollback" JSONB,
    "journal_path" TEXT,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "handed_off_at" TIMESTAMPTZ,
    "started_at" TIMESTAMPTZ,
    "finished_at" TIMESTAMPTZ,
    "heartbeat_at" TIMESTAMPTZ,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "software_update_runs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "software_update_runs_job_id_key" ON "software_update_runs"("job_id");

-- CreateIndex
CREATE INDEX "software_update_runs_created_at_idx" ON "software_update_runs"("created_at" DESC);

-- AddForeignKey
ALTER TABLE "software_update_runs" ADD CONSTRAINT "software_update_runs_requested_by_id_fkey" FOREIGN KEY ("requested_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "software_update_runs" ADD CONSTRAINT "software_update_runs_job_id_fkey" FOREIGN KEY ("job_id") REFERENCES "jobs"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- At most one active software update run at a time. A constant-expression
-- partial unique index: Prisma cannot express it, so it lives only here and in
-- raw-sql-indexes.json. Never replace it with @@unique or a findFirst check.
CREATE UNIQUE INDEX "software_update_runs_active_uniq_idx" ON "software_update_runs" ((true)) WHERE "status" IN ('queued', 'backing_up', 'handed_off', 'running');
