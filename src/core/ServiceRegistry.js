/**
 * Simple service registry for dependency injection.
 * Services are registered by name and can be injected into Presenters.
 */
class ServiceRegistryImpl {
  constructor() {
    this._services = new Map();
  }

  /**
   * Register a service.
   * @param {string} name
   * @param {Object} service
   */
  register(name, service) {
    this._services.set(name, service);
  }

  /**
   * Get a registered service.
   * @param {string} name
   * @returns {Object}
   */
  get(name) {
    if (!this._services.has(name)) {
      throw new Error(`Service "${name}" not registered`);
    }
    return this._services.get(name);
  }

  /**
   * Check if a service is registered.
   * @param {string} name
   * @returns {boolean}
   */
  has(name) {
    return this._services.has(name);
  }

  /**
   * Get all services as an object.
   * @returns {Object}
   */
  getAll() {
    return Object.fromEntries(this._services);
  }

  /**
   * Clear all registered services.
   */
  clear() {
    this._services.clear();
  }
}

export const ServiceRegistry = new ServiceRegistryImpl();

export default ServiceRegistry;
