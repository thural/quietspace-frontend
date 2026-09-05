/**
 * @typedef {Object} StoreService
 * @property {function(any): Store} createStore - Create a new store
 * @property {function(Store, function): any} useStore - Use values from a store
 * @property {function(any): Signal} signal - Create a signal
 * @property {function(function): Signal} computed - Create a computed value
 * @property {function(string, Store): void} persist - Persist store to localStorage
 * @property {function(): StoreService} createMock - Create mock StoreService
 */

/**
 * @typedef {Object} Store
 * @property {function} getState - Get the current state
 * @property {function} setState - Set the state
 * @property {function} subscribe - Subscribe to state changes
 */
export class Store {
  constructor(initialState = {}) {
    this._state = { ...initialState };
    this._subscribers = new Set();
  }

  getState() {
    return this._state;
  }

  setState(partState) {
    this._state = { ...this._state, ...partState };
    this._subscribers.forEach((cb) => cb(this._state));
  }

  subscribe(callback) {
    this._subscribers.add(callback);
    return () => this._subscribers.delete(callback);
  }
}

/**
 * @typedef {Object} Signal
 * @property {any} value - The current signal value
 * @property {function} get - Get the current value
 * @property {function} set - Set the value
 * @property {function} subscribe - Subscribe to value changes
 */
export class Signal {
  constructor(initialValue) {
    this._value = initialValue;
    this._subscribers = new Set();
  }

  get value() {
    return this._value;
  }

  set value(newValue) {
    this._value = newValue;
    this._subscribers.forEach((cb) => cb(newValue));
  }

  subscribe(callback) {
    this._subscribers.add(callback);
    return () => this._subscribers.delete(callback);
  }
}

/**
 * @typedef {Object} ComputedValue
 * @property {any} value - The current computed value
 * @property {function} refresh - Refresh the computed value
 */
export class ComputedValue {
  constructor(getter) {
    this._getter = getter;
    this._value = getter();
    this._subscribers = new Set();
    this._dirty = true;
  }

  get value() {
    if (this._dirty) {
      this._value = this._getter();
      this._dirty = false;
    }
    return this._value;
  }

  refresh() {
    this._dirty = true;
    return this.value;
  }

  subscribe(callback) {
    this._subscribers.add(callback);
    return () => this._subscribers.delete(callback);
  }
}