import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SessionListView } from './SessionListView';
import { SessionListPresenter } from './SessionListPresenter';
import { fetchSessions, revokeSession, revokeAllSessions } from '@/api/requests/authRequests';
import { ServiceRegistry } from '@/core/ServiceRegistry';

const { accessControl } = ServiceRegistry.getAll();

export function createSessionListFactory() {
  return createViewPresenterFactory(
    SessionListView,
    SessionListPresenter,
    {
      fetchSessions,
      revokeSession,
      revokeAllSessions,
      accessControl: accessControl,
    }
  );
}