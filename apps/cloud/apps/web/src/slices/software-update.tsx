// The software-update slice, on the web: what is deployed, whether a newer
// version exists, the update history and the check, start and cancel controls,
// on one page. `software_update:read` is the string every read route of
// `/api/admin/software-update` enforces; starting and cancelling
// (`software_update:write`) are gated inside the page.
import { softwareUpdateAdminSections } from '@marinoscar/platform-web/software-update/ui';
import { lazy } from 'react';

import type { WebSlice } from './slice';

const SoftwareUpdatePage = lazy(() => import('@marinoscar/platform-web/software-update/ui'));

export const softwareUpdateWebSlice: WebSlice = {
  id: 'software-update',
  routes: [{ path: 'admin/settings/software-update', permission: 'software_update:read', element: <SoftwareUpdatePage /> }],
  adminCards: [{ group: 'Operations', cards: softwareUpdateAdminSections.operations }],
  consolePermissions: ['software_update:read'],
};
