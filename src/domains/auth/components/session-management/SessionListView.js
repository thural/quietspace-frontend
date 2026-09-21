import { BaseView } from '@/core/BaseView';
import { EVENT, onTyped } from '@/core/events/DomainEvents.js';
import { format } from 'date-fns';

export class SessionListView extends BaseView {
  constructor({ onRevoke, onRevokeAll } = {}) {
    super({});
    this._onRevoke = onRevoke;
    this._onRevokeAll = onRevokeAll;
    this._sessions = [];
  }

  template() {
    return `
      <div class="session-management">
        <div class="session-header">
          <h2>Active Sessions</h2>
          <button class="btn btn-danger revoke-all-btn" ${this._sessions.length <= 1 ? 'disabled' : ''}>
            Revoke All Other Sessions
          </button>
        </div>
        <div class="session-list" role="list">
          ${this._sessions.length === 0 ? '<p class="no-sessions">No active sessions</p>' : ''}
        </div>
      </div>
    `;
  }

  bindEvents() {
    this.delegate({
      'revoke-session': (e, target) => {
        const sessionId = target.dataset.sessionId;
        this._onRevoke(sessionId);
      },
      'revoke-all': () => {
        this._onRevokeAll();
      }
    });
  }

  setSessions(sessions) {
    this._sessions = sessions;
    this._renderSessions();
  }

  _renderSessions() {
    const container = this.$('.session-list');
    if (!container) return;

    if (this._sessions.length === 0) {
      container.innerHTML = '<p class="no-sessions">No active sessions</p>';
      return;
    }

    const revokeAllBtn = this.$('.revoke-all-btn');
    if (revokeAllBtn) {
      revokeAllBtn.disabled = this._sessions.length <= 1;
    }

    container.innerHTML = this._sessions.map(session => `
      <div class="session-item" role="listitem">
        <div class="session-info">
          <div class="session-device">
            <span class="device-icon">${this._getDeviceIcon(session.userAgent)}</span>
            <span class="device-name">${this._parseDeviceName(session.userAgent)}</span>
          </div>
          <div class="session-meta">
            <span class="session-location">${session.ipAddress || 'Unknown location'}</span>
            <span class="session-time">Last active: ${format(session.lastActive, 'MMM d, yyyy HH:mm')}</span>
            ${session.current ? '<span class="current-badge">Current</span>' : ''}
          </div>
        </div>
        <button class="btn btn-ghost revoke-session-btn" data-action="revoke-session" data-session-id="${session.id}" ${session.current ? 'disabled' : ''} aria-label="Revoke session">
          Revoke
        </button>
      </div>
    `).join('');
  }

  _getDeviceIcon(userAgent) {
    if (!userAgent) return '💻';
    const ua = userAgent.toLowerCase();
    if (ua.includes('mobile')) return '📱';
    if (ua.includes('tablet')) return '📱';
    return '💻';
  }

  _parseDeviceName(userAgent) {
    if (!userAgent) return 'Unknown Device';
    const ua = userAgent.toLowerCase();
    if (ua.includes('chrome')) return 'Chrome';
    if (ua.includes('firefox')) return 'Firefox';
    if (ua.includes('safari') && !ua.includes('chrome')) return 'Safari';
    if (ua.includes('edge')) return 'Edge';
    if (ua.includes('mobile')) return 'Mobile Browser';
    return 'Unknown Browser';
  }
}

export default SessionListView;