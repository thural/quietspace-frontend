import { createViewPresenterFactory } from '@/core/ViewPresenterFactory';
import { SessionListView } from './SessionListView';
import { SessionListPresenter } from './SessionListPresenter';
import { fetchSessions, revokeSession, revokeAllSessions } from '@/api/requests/authRequests';

export function createSessionListFactory() {
  return createViewPresenterFactory(
    SessionListView,
    SessionListPresenter,
    {
      fetchSessions,
      revokeSession,
      revokeAllSessions,
    }
  );
}