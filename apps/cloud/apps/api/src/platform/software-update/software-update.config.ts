// The software-update slice, configured once: `/api/admin/software-update`, the
// `software_update.prepare` and `software_update.reconcile` job types and the
// minute reconcile task. The spool directory and the shared secret come from
// `UPDATE_SPOOL_DIR` and `UPDATE_RUNNER_SECRET` (compose wiring written by the
// CLI); the CLI name is this app's. The queue is global (`JobsModule.forRoot`),
// so it is not imported here.
import { CLI_NAME } from '@app/shared';
import { SoftwareUpdateModule } from '@marinoscar/platform-api/software-update';

import { SoftwareUpdateHostModule } from './software-update-host.module';

export interface SoftwareUpdateSliceOptions {
  /** True when the db-backup slice is mounted: binds the optional backup-first port. */
  readonly withBackup: boolean;
}

export function createSoftwareUpdateModule(options: SoftwareUpdateSliceOptions) {
  return SoftwareUpdateModule.forRoot({
    cliName: CLI_NAME,
    imports: options.withBackup ? [SoftwareUpdateHostModule] : [],
  });
}
