import { GenericError as R, BaseError as y, NetworkError as i, ValidationError as m, AuthenticationError as l, SystemError as N, TokenRefreshError as f, NetworkTimeoutError as s, RateLimitError as d, RequiredFieldError as A, InvalidFormatError as S, InvalidCredentialsError as M, TokenExpiredError as k, PermissionDeniedError as w, MemoryError as I, DatabaseError as T, DependencyError as h, ServerError as D, NetworkAuthenticationError as O, BadRequestError as L, NetworkConnectionError as v } from "./error.classes.es.js";
import { a as u, b as E } from "./ErrorEnums-ChpNRZEc.mjs";
class b {
  /**
   * Create error from parameters
   */
  create(r, e, t, o, c = {}) {
    return new R(
      r,
      e,
      t,
      o,
      c.recoverable ?? !0,
      c.recoveryStrategy ?? u.MANUAL,
      c.userMessage,
      c.suggestedActions,
      c.metadata,
      c.cause,
      c.context
    );
  }
  /**
   * Create error from existing Error
   */
  fromError(r, e, t, o) {
    return y.fromError(r, e, t, o);
  }
  /**
   * Create network error
   */
  createNetworkError(r, e, t) {
    return new i(r, "NETWORK_ERROR", e, t);
  }
  /**
   * Create validation error
   */
  createValidationError(r, e, t) {
    return new m(r, "VALIDATION_ERROR", e, t);
  }
  /**
   * Create authentication error
   */
  createAuthenticationError(r, e) {
    return new l(r, "AUTHENTICATION_ERROR", e);
  }
  /**
   * Create system error
   */
  createSystemError(r, e, t) {
    return new N(r, "SYSTEM_ERROR", e, t);
  }
  /**
   * Create token refresh error
   */
  createTokenRefreshError(r, e) {
    return new f(r, { originalError: e });
  }
  /**
   * Create network timeout error
   */
  createNetworkTimeoutError(r, e, t) {
    return new s(r, e, { endpoint: t });
  }
  /**
   * Create rate limit error
   */
  createRateLimitError(r, e, t) {
    return new d(r, e, { endpoint: t });
  }
  /**
   * Create required field error
   */
  createRequiredFieldError(r, e) {
    return new A(r, e);
  }
  /**
   * Create invalid format error
   */
  createInvalidFormatError(r, e, t, o) {
    return new S(r, e, t, o);
  }
  /**
   * Create invalid credentials error
   */
  createInvalidCredentialsError(r, e) {
    return new M(r, e);
  }
  /**
   * Create token expired error
   */
  createTokenExpiredError(r, e, t) {
    return new k(r, e, t);
  }
  /**
   * Create permission denied error
   */
  createPermissionDeniedError(r, e, t, o) {
    return new w(r, e, t, o);
  }
  /**
   * Create memory error
   */
  createMemoryError(r, e, t) {
    return new I(r, e, t);
  }
  /**
   * Create database error
   */
  createDatabaseError(r, e, t, o) {
    return new T(r, e, t, o);
  }
  /**
   * Create dependency error
   */
  createDependencyError(r, e, t, o) {
    return new h(r, e, t, o);
  }
  /**
   * Create error from HTTP response
   */
  fromHttpResponse(r, e, t) {
    switch (e) {
      case 400:
        return new L(r, void 0, { cause: t });
      case 401:
        return new O(r, void 0, { statusCode: 401, cause: t });
      case 403:
        return new w(r, "access_denied", void 0, void 0, { cause: t });
      case 408:
        return new s(r, void 0, { cause: t });
      case 429:
        return new d(r, void 0, { cause: t });
      case 500:
      case 502:
      case 503:
      case 504:
        return new D(r, void 0, { statusCode: e, cause: t });
      default:
        return e >= 400 && e < 500 ? new i(r, "CLIENT_ERROR", e, void 0, void 0, 0, {
          severity: E.MEDIUM,
          recoverable: !1,
          recoveryStrategy: u.MANUAL,
          cause: t
        }) : e >= 500 ? new i(r, "SERVER_ERROR", e, void 0, void 0, 0, {
          severity: E.HIGH,
          recoverable: !0,
          recoveryStrategy: u.DELAYED,
          cause: t
        }) : new i(r, "UNKNOWN_ERROR", e, void 0, void 0, 0, {
          severity: E.MEDIUM,
          recoverable: !0,
          recoveryStrategy: u.MANUAL,
          cause: t
        });
    }
  }
  /**
   * Create error from network exception
   */
  fromNetworkException(r, e) {
    const t = r.message.toLowerCase();
    return t.includes("timeout") || t.includes("timed out") ? new s(r.message, void 0, { endpoint: e, cause: r }) : t.includes("connection refused") || t.includes("enotfound") || t.includes("network unreachable") ? new v(r.message, e, { cause: r }) : t.includes("cors") || t.includes("cross-origin") ? new i(
      r.message,
      "CLIENT_ERROR",
      void 0,
      e,
      void 0,
      0,
      {
        severity: E.MEDIUM,
        recoverable: !1,
        recoveryStrategy: u.MANUAL,
        metadata: { originalError: r?.message }
      }
    ) : new v(r.message, e, { cause: r });
  }
  /**
   * Create error with context
   */
  createWithContext(r, e) {
    return r.copy({ context: e });
  }
  /**
   * Create error with custom recovery options
   */
  createWithRecovery(r, e, t) {
    return r.copy({
      recoveryStrategy: e,
      suggestedActions: t
    });
  }
  /**
   * Create error with severity override
   */
  createWithSeverity(r, e) {
    return r.copy({ severity: e });
  }
}
const a = new b(), F = (n, r, e, t, o) => a.create(n, r, e, t, o), x = (n, r, e, t) => a.fromError(n, r, e, t), V = (n, r, e) => a.createNetworkError(n, r, e), W = (n, r, e) => a.createValidationError(n, r, e), p = (n, r) => a.createAuthenticationError(n, r), H = (n, r, e) => a.createSystemError(n, r, e);
export {
  b as ErrorFactory,
  p as createAuthenticationError,
  F as createError,
  x as createErrorFrom,
  V as createNetworkError,
  H as createSystemError,
  W as createValidationError,
  a as errorFactory
};
//# sourceMappingURL=error.factories.es.js.map
