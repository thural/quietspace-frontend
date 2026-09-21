import { BasePresenter } from '@/core/BasePresenter';
import { fetchSessions, revokeSession, revokeAllSessions } from '@/api/requests/authRequests';
import { EVENT, onTyped } from '@/core/events/DomainEvents';

export class SessionListPresenter extends BasePresenter {
  constructor(view, options = {}) {
    super(view, options);
    this.state = {
      sessions: [],
      loading: false,
      error: null,
    };
  }

  onInit() {
    this._loadSessions();
    this._subscribeToEvents();
  }

  _subscribeToEvents() {
    this._unsubSessionUpdate = onTyped(EVENT.SESSION_REVOKED, (e) => {
      if (e.detail.sessionId) {
        this._removeSession(e.detail.sessionId);
      }
    });

    this._unsubSessionBulk = onTyped(EVENT.SESSIONS_REVOKED, () => {
      this._loadSessions();
    });
  }

  async _loadSessions() {
    this.setState({ loading: true, error: null });
    try {
      const result = await fetchSessions();
      if (result.success) {
        this.setState({ sessions: result.data, loading: false });
      } else {
        this.setState({ error: result.error, loading: false });
      }
    } catch (error) {
      this.setState({ error: error.message, loading: false });
    }
  }

  _revokeSession(sessionId) {
    revokeSession(sessionId)
      .then(result => {
        if (result.success) {
          this._removeSession(sessionId);
        }
      })
      .catch(error => {
        this.setState({ error: error.message });
      });
  }

  _removeSession(sessionId) {
    this.setState({
      sessions: this.state.sessions.filter(s => s.id !== sessionId)
    });
  }

  _revokeAll() {
    revokeAllSessions()
      .then(result => {
        if (result.success) {
          this._loadSessions();
        }
      })
      .catch(error => {
        this.setState({ error: error.message });
      });
  }

  onStateChange(prevState, nextState) {
    if (prevState.sessions !== nextState.sessions) {
      this.view.setSessions(nextState.sessions);
    }
    if (prevState.loading !== nextState.loading) {
      this.view.setLoading(nextState.loading);
    }
    if (prevState.error !== nextState.error) {
      this.view.setError(nextState.error);
    }
  }
}

export default SessionListPresenter;