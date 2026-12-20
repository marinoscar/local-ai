// =============================================================================
// The starter's binding of the software-update slice's one host port
// =============================================================================
//
// `SOFTWARE_UPDATE_BACKUP` is the backup taken before an update. It is bound to
// the db-backup slice's ready binding, which starts a manual backup through the
// same runner `POST /api/admin/db-backup/runs` uses. This module is imported
// ONLY when the db-backup slice is enabled (`./software-update.config.ts`);
// without it the port stays unbound and "back up first" reports unavailable.
// =============================================================================

import { Module } from '@nestjs/common';
import { DbBackupSoftwareUpdateBackup } from '@marinoscar/platform-api/db-backup';
import { SOFTWARE_UPDATE_BACKUP } from '@marinoscar/platform-api/software-update';

import { DbBackupModule } from '../db-backup/db-backup.config';

const BACKUP_BINDING = { provide: SOFTWARE_UPDATE_BACKUP, useExisting: DbBackupSoftwareUpdateBackup };

/** Binds `SOFTWARE_UPDATE_BACKUP` to the database backup slice. */
@Module({
  imports: [DbBackupModule],
  providers: [DbBackupSoftwareUpdateBackup, BACKUP_BINDING],
  exports: [SOFTWARE_UPDATE_BACKUP],
})
export class SoftwareUpdateHostModule {}
