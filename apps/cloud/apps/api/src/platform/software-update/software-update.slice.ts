// The software-update slice: update the deployed app from Administration or the
// API (`/api/admin/software-update`). The API only records the request and
// verifies the result; the host runner (`<cli> deploy runner`, installed by the
// CLI) does the work on the host. Admin page: `/admin/settings/software-update`.
// Optionally takes a database backup first, when the db-backup slice is on.
import type { ApiSlice } from '../slices/slice';

export const softwareUpdateSlice: ApiSlice = {
  id: 'software-update',
  permissionSlices: ['software-update'],
  contribute: () => {
    const update = require('@marinoscar/platform-api/software-update') as typeof import('@marinoscar/platform-api/software-update');
    return { notifications: update.SOFTWARE_UPDATE_NOTIFICATIONS };
  },
  userData: () => ({
    // An update run is deployment history: its job survives a factory reset.
    keepJobsReferencedBy: [{ model: 'SoftwareUpdateRun', field: 'jobId' }],
  }),
  modules: (enabled) => {
    const { createSoftwareUpdateModule } = require('./software-update.config') as typeof import('./software-update.config');
    return [createSoftwareUpdateModule({ withBackup: enabled.has('db-backup') })];
  },
};
