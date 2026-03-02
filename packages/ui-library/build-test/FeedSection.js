var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __toESM = (mod, isNodeMode, target) => {
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  for (let key of __getOwnPropNames(mod))
    if (!__hasOwnProp.call(to, key))
      __defProp(to, key, {
        get: () => mod[key],
        enumerable: true
      });
  return to;
};
var __commonJS = (cb, mod) => () => (mod || cb((mod = { exports: {} }).exports, mod), mod.exports);

// ../../node_modules/react/cjs/react.development.js
var require_react_development = __commonJS((exports, module) => {
  (function() {
    function defineDeprecationWarning(methodName, info) {
      Object.defineProperty(Component.prototype, methodName, {
        get: function() {
          console.warn("%s(...) is deprecated in plain JavaScript React classes. %s", info[0], info[1]);
        }
      });
    }
    function getIteratorFn(maybeIterable) {
      if (maybeIterable === null || typeof maybeIterable !== "object")
        return null;
      maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
      return typeof maybeIterable === "function" ? maybeIterable : null;
    }
    function warnNoop(publicInstance, callerName) {
      publicInstance = (publicInstance = publicInstance.constructor) && (publicInstance.displayName || publicInstance.name) || "ReactClass";
      var warningKey = publicInstance + "." + callerName;
      didWarnStateUpdateForUnmountedComponent[warningKey] || (console.error("Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.", callerName, publicInstance), didWarnStateUpdateForUnmountedComponent[warningKey] = true);
    }
    function Component(props, context, updater) {
      this.props = props;
      this.context = context;
      this.refs = emptyObject;
      this.updater = updater || ReactNoopUpdateQueue;
    }
    function ComponentDummy() {}
    function PureComponent(props, context, updater) {
      this.props = props;
      this.context = context;
      this.refs = emptyObject;
      this.updater = updater || ReactNoopUpdateQueue;
    }
    function noop() {}
    function testStringCoercion(value) {
      return "" + value;
    }
    function checkKeyStringCoercion(value) {
      try {
        testStringCoercion(value);
        var JSCompiler_inline_result = false;
      } catch (e) {
        JSCompiler_inline_result = true;
      }
      if (JSCompiler_inline_result) {
        JSCompiler_inline_result = console;
        var JSCompiler_temp_const = JSCompiler_inline_result.error;
        var JSCompiler_inline_result$jscomp$0 = typeof Symbol === "function" && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
        JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
        return testStringCoercion(value);
      }
    }
    function getComponentNameFromType(type) {
      if (type == null)
        return null;
      if (typeof type === "function")
        return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
      if (typeof type === "string")
        return type;
      switch (type) {
        case REACT_FRAGMENT_TYPE:
          return "Fragment";
        case REACT_PROFILER_TYPE:
          return "Profiler";
        case REACT_STRICT_MODE_TYPE:
          return "StrictMode";
        case REACT_SUSPENSE_TYPE:
          return "Suspense";
        case REACT_SUSPENSE_LIST_TYPE:
          return "SuspenseList";
        case REACT_ACTIVITY_TYPE:
          return "Activity";
      }
      if (typeof type === "object")
        switch (typeof type.tag === "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof) {
          case REACT_PORTAL_TYPE:
            return "Portal";
          case REACT_CONTEXT_TYPE:
            return type.displayName || "Context";
          case REACT_CONSUMER_TYPE:
            return (type._context.displayName || "Context") + ".Consumer";
          case REACT_FORWARD_REF_TYPE:
            var innerType = type.render;
            type = type.displayName;
            type || (type = innerType.displayName || innerType.name || "", type = type !== "" ? "ForwardRef(" + type + ")" : "ForwardRef");
            return type;
          case REACT_MEMO_TYPE:
            return innerType = type.displayName || null, innerType !== null ? innerType : getComponentNameFromType(type.type) || "Memo";
          case REACT_LAZY_TYPE:
            innerType = type._payload;
            type = type._init;
            try {
              return getComponentNameFromType(type(innerType));
            } catch (x) {}
        }
      return null;
    }
    function getTaskName(type) {
      if (type === REACT_FRAGMENT_TYPE)
        return "<>";
      if (typeof type === "object" && type !== null && type.$$typeof === REACT_LAZY_TYPE)
        return "<...>";
      try {
        var name = getComponentNameFromType(type);
        return name ? "<" + name + ">" : "<...>";
      } catch (x) {
        return "<...>";
      }
    }
    function getOwner() {
      var dispatcher = ReactSharedInternals.A;
      return dispatcher === null ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
      return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
      if (hasOwnProperty.call(config, "key")) {
        var getter = Object.getOwnPropertyDescriptor(config, "key").get;
        if (getter && getter.isReactWarning)
          return false;
      }
      return config.key !== undefined;
    }
    function defineKeyPropWarningGetter(props, displayName) {
      function warnAboutAccessingKey() {
        specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
      }
      warnAboutAccessingKey.isReactWarning = true;
      Object.defineProperty(props, "key", {
        get: warnAboutAccessingKey,
        configurable: true
      });
    }
    function elementRefGetterWithDeprecationWarning() {
      var componentName = getComponentNameFromType(this.type);
      didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
      componentName = this.props.ref;
      return componentName !== undefined ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
      var refProp = props.ref;
      type = {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        props,
        _owner: owner
      };
      (refProp !== undefined ? refProp : null) !== null ? Object.defineProperty(type, "ref", {
        enumerable: false,
        get: elementRefGetterWithDeprecationWarning
      }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
      type._store = {};
      Object.defineProperty(type._store, "validated", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: 0
      });
      Object.defineProperty(type, "_debugInfo", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: null
      });
      Object.defineProperty(type, "_debugStack", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: debugStack
      });
      Object.defineProperty(type, "_debugTask", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: debugTask
      });
      Object.freeze && (Object.freeze(type.props), Object.freeze(type));
      return type;
    }
    function cloneAndReplaceKey(oldElement, newKey) {
      newKey = ReactElement(oldElement.type, newKey, oldElement.props, oldElement._owner, oldElement._debugStack, oldElement._debugTask);
      oldElement._store && (newKey._store.validated = oldElement._store.validated);
      return newKey;
    }
    function validateChildKeys(node) {
      isValidElement(node) ? node._store && (node._store.validated = 1) : typeof node === "object" && node !== null && node.$$typeof === REACT_LAZY_TYPE && (node._payload.status === "fulfilled" ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
      return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    function escape(key) {
      var escaperLookup = { "=": "=0", ":": "=2" };
      return "$" + key.replace(/[=:]/g, function(match) {
        return escaperLookup[match];
      });
    }
    function getElementKey(element, index) {
      return typeof element === "object" && element !== null && element.key != null ? (checkKeyStringCoercion(element.key), escape("" + element.key)) : index.toString(36);
    }
    function resolveThenable(thenable) {
      switch (thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenable.reason;
        default:
          switch (typeof thenable.status === "string" ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
            thenable.status === "pending" && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
          }, function(error) {
            thenable.status === "pending" && (thenable.status = "rejected", thenable.reason = error);
          })), thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenable.reason;
          }
      }
      throw thenable;
    }
    function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
      var type = typeof children;
      if (type === "undefined" || type === "boolean")
        children = null;
      var invokeCallback = false;
      if (children === null)
        invokeCallback = true;
      else
        switch (type) {
          case "bigint":
          case "string":
          case "number":
            invokeCallback = true;
            break;
          case "object":
            switch (children.$$typeof) {
              case REACT_ELEMENT_TYPE:
              case REACT_PORTAL_TYPE:
                invokeCallback = true;
                break;
              case REACT_LAZY_TYPE:
                return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
            }
        }
      if (invokeCallback) {
        invokeCallback = children;
        callback = callback(invokeCallback);
        var childKey = nameSoFar === "" ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
        isArrayImpl(callback) ? (escapedPrefix = "", childKey != null && (escapedPrefix = childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
          return c;
        })) : callback != null && (isValidElement(callback) && (callback.key != null && (invokeCallback && invokeCallback.key === callback.key || checkKeyStringCoercion(callback.key)), escapedPrefix = cloneAndReplaceKey(callback, escapedPrefix + (callback.key == null || invokeCallback && invokeCallback.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + childKey), nameSoFar !== "" && invokeCallback != null && isValidElement(invokeCallback) && invokeCallback.key == null && invokeCallback._store && !invokeCallback._store.validated && (escapedPrefix._store.validated = 2), callback = escapedPrefix), array.push(callback));
        return 1;
      }
      invokeCallback = 0;
      childKey = nameSoFar === "" ? "." : nameSoFar + ":";
      if (isArrayImpl(children))
        for (var i = 0;i < children.length; i++)
          nameSoFar = children[i], type = childKey + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
      else if (i = getIteratorFn(children), typeof i === "function")
        for (i === children.entries && (didWarnAboutMaps || console.warn("Using Maps as children is not supported. Use an array of keyed ReactElements instead."), didWarnAboutMaps = true), children = i.call(children), i = 0;!(nameSoFar = children.next()).done; )
          nameSoFar = nameSoFar.value, type = childKey + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
      else if (type === "object") {
        if (typeof children.then === "function")
          return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
        array = String(children);
        throw Error("Objects are not valid as a React child (found: " + (array === "[object Object]" ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
      }
      return invokeCallback;
    }
    function mapChildren(children, func, context) {
      if (children == null)
        return children;
      var result = [], count = 0;
      mapIntoArray(children, result, "", "", function(child) {
        return func.call(context, child, count++);
      });
      return result;
    }
    function lazyInitializer(payload) {
      if (payload._status === -1) {
        var ioInfo = payload._ioInfo;
        ioInfo != null && (ioInfo.start = ioInfo.end = performance.now());
        ioInfo = payload._result;
        var thenable = ioInfo();
        thenable.then(function(moduleObject) {
          if (payload._status === 0 || payload._status === -1) {
            payload._status = 1;
            payload._result = moduleObject;
            var _ioInfo = payload._ioInfo;
            _ioInfo != null && (_ioInfo.end = performance.now());
            thenable.status === undefined && (thenable.status = "fulfilled", thenable.value = moduleObject);
          }
        }, function(error) {
          if (payload._status === 0 || payload._status === -1) {
            payload._status = 2;
            payload._result = error;
            var _ioInfo2 = payload._ioInfo;
            _ioInfo2 != null && (_ioInfo2.end = performance.now());
            thenable.status === undefined && (thenable.status = "rejected", thenable.reason = error);
          }
        });
        ioInfo = payload._ioInfo;
        if (ioInfo != null) {
          ioInfo.value = thenable;
          var displayName = thenable.displayName;
          typeof displayName === "string" && (ioInfo.name = displayName);
        }
        payload._status === -1 && (payload._status = 0, payload._result = thenable);
      }
      if (payload._status === 1)
        return ioInfo = payload._result, ioInfo === undefined && console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))

Did you accidentally put curly braces around the import?`, ioInfo), "default" in ioInfo || console.error(`lazy: Expected the result of a dynamic import() call. Instead received: %s

Your code should look like: 
  const MyComponent = lazy(() => import('./MyComponent'))`, ioInfo), ioInfo.default;
      throw payload._result;
    }
    function resolveDispatcher() {
      var dispatcher = ReactSharedInternals.H;
      dispatcher === null && console.error(`Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`);
      return dispatcher;
    }
    function releaseAsyncTransition() {
      ReactSharedInternals.asyncTransitions--;
    }
    function enqueueTask(task) {
      if (enqueueTaskImpl === null)
        try {
          var requireString = ("require" + Math.random()).slice(0, 7);
          enqueueTaskImpl = (module && module[requireString]).call(module, "timers").setImmediate;
        } catch (_err) {
          enqueueTaskImpl = function(callback) {
            didWarnAboutMessageChannel === false && (didWarnAboutMessageChannel = true, typeof MessageChannel === "undefined" && console.error("This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."));
            var channel = new MessageChannel;
            channel.port1.onmessage = callback;
            channel.port2.postMessage(undefined);
          };
        }
      return enqueueTaskImpl(task);
    }
    function aggregateErrors(errors) {
      return 1 < errors.length && typeof AggregateError === "function" ? new AggregateError(errors) : errors[0];
    }
    function popActScope(prevActQueue, prevActScopeDepth) {
      prevActScopeDepth !== actScopeDepth - 1 && console.error("You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. ");
      actScopeDepth = prevActScopeDepth;
    }
    function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
      var queue = ReactSharedInternals.actQueue;
      if (queue !== null)
        if (queue.length !== 0)
          try {
            flushActQueue(queue);
            enqueueTask(function() {
              return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
            });
            return;
          } catch (error) {
            ReactSharedInternals.thrownErrors.push(error);
          }
        else
          ReactSharedInternals.actQueue = null;
      0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve(returnValue);
    }
    function flushActQueue(queue) {
      if (!isFlushing) {
        isFlushing = true;
        var i = 0;
        try {
          for (;i < queue.length; i++) {
            var callback = queue[i];
            do {
              ReactSharedInternals.didUsePromise = false;
              var continuation = callback(false);
              if (continuation !== null) {
                if (ReactSharedInternals.didUsePromise) {
                  queue[i] = callback;
                  queue.splice(0, i);
                  return;
                }
                callback = continuation;
              } else
                break;
            } while (1);
          }
          queue.length = 0;
        } catch (error) {
          queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
        } finally {
          isFlushing = false;
        }
      }
    }
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart === "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
    var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, didWarnStateUpdateForUnmountedComponent = {}, ReactNoopUpdateQueue = {
      isMounted: function() {
        return false;
      },
      enqueueForceUpdate: function(publicInstance) {
        warnNoop(publicInstance, "forceUpdate");
      },
      enqueueReplaceState: function(publicInstance) {
        warnNoop(publicInstance, "replaceState");
      },
      enqueueSetState: function(publicInstance) {
        warnNoop(publicInstance, "setState");
      }
    }, assign = Object.assign, emptyObject = {};
    Object.freeze(emptyObject);
    Component.prototype.isReactComponent = {};
    Component.prototype.setState = function(partialState, callback) {
      if (typeof partialState !== "object" && typeof partialState !== "function" && partialState != null)
        throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
      this.updater.enqueueSetState(this, partialState, callback, "setState");
    };
    Component.prototype.forceUpdate = function(callback) {
      this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
    };
    var deprecatedAPIs = {
      isMounted: [
        "isMounted",
        "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
      ],
      replaceState: [
        "replaceState",
        "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
      ]
    };
    for (fnName in deprecatedAPIs)
      deprecatedAPIs.hasOwnProperty(fnName) && defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
    ComponentDummy.prototype = Component.prototype;
    deprecatedAPIs = PureComponent.prototype = new ComponentDummy;
    deprecatedAPIs.constructor = PureComponent;
    assign(deprecatedAPIs, Component.prototype);
    deprecatedAPIs.isPureReactComponent = true;
    var isArrayImpl = Array.isArray, REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = {
      H: null,
      A: null,
      T: null,
      S: null,
      actQueue: null,
      asyncTransitions: 0,
      isBatchingLegacy: false,
      didScheduleLegacyUpdate: false,
      didUsePromise: false,
      thrownErrors: [],
      getCurrentStack: null,
      recentlyCreatedOwnerStacks: 0
    }, hasOwnProperty = Object.prototype.hasOwnProperty, createTask = console.createTask ? console.createTask : function() {
      return null;
    };
    deprecatedAPIs = {
      react_stack_bottom_frame: function(callStackForError) {
        return callStackForError();
      }
    };
    var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = deprecatedAPIs.react_stack_bottom_frame.bind(deprecatedAPIs, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutMaps = false, userProvidedKeyEscapeRegex = /\/+/g, reportGlobalError = typeof reportError === "function" ? reportError : function(error) {
      if (typeof window === "object" && typeof window.ErrorEvent === "function") {
        var event = new window.ErrorEvent("error", {
          bubbles: true,
          cancelable: true,
          message: typeof error === "object" && error !== null && typeof error.message === "string" ? String(error.message) : String(error),
          error
        });
        if (!window.dispatchEvent(event))
          return;
      } else if (typeof process === "object" && typeof process.emit === "function") {
        process.emit("uncaughtException", error);
        return;
      }
      console.error(error);
    }, didWarnAboutMessageChannel = false, enqueueTaskImpl = null, actScopeDepth = 0, didWarnNoAwaitAct = false, isFlushing = false, queueSeveralMicrotasks = typeof queueMicrotask === "function" ? function(callback) {
      queueMicrotask(function() {
        return queueMicrotask(callback);
      });
    } : enqueueTask;
    deprecatedAPIs = Object.freeze({
      __proto__: null,
      c: function(size) {
        return resolveDispatcher().useMemoCache(size);
      }
    });
    var fnName = {
      map: mapChildren,
      forEach: function(children, forEachFunc, forEachContext) {
        mapChildren(children, function() {
          forEachFunc.apply(this, arguments);
        }, forEachContext);
      },
      count: function(children) {
        var n = 0;
        mapChildren(children, function() {
          n++;
        });
        return n;
      },
      toArray: function(children) {
        return mapChildren(children, function(child) {
          return child;
        }) || [];
      },
      only: function(children) {
        if (!isValidElement(children))
          throw Error("React.Children.only expected to receive a single React element child.");
        return children;
      }
    };
    exports.Activity = REACT_ACTIVITY_TYPE;
    exports.Children = fnName;
    exports.Component = Component;
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.Profiler = REACT_PROFILER_TYPE;
    exports.PureComponent = PureComponent;
    exports.StrictMode = REACT_STRICT_MODE_TYPE;
    exports.Suspense = REACT_SUSPENSE_TYPE;
    exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
    exports.__COMPILER_RUNTIME = deprecatedAPIs;
    exports.act = function(callback) {
      var prevActQueue = ReactSharedInternals.actQueue, prevActScopeDepth = actScopeDepth;
      actScopeDepth++;
      var queue = ReactSharedInternals.actQueue = prevActQueue !== null ? prevActQueue : [], didAwaitActCall = false;
      try {
        var result = callback();
      } catch (error) {
        ReactSharedInternals.thrownErrors.push(error);
      }
      if (0 < ReactSharedInternals.thrownErrors.length)
        throw popActScope(prevActQueue, prevActScopeDepth), callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
      if (result !== null && typeof result === "object" && typeof result.then === "function") {
        var thenable = result;
        queueSeveralMicrotasks(function() {
          didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error("You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"));
        });
        return {
          then: function(resolve, reject) {
            didAwaitActCall = true;
            thenable.then(function(returnValue) {
              popActScope(prevActQueue, prevActScopeDepth);
              if (prevActScopeDepth === 0) {
                try {
                  flushActQueue(queue), enqueueTask(function() {
                    return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                  });
                } catch (error$0) {
                  ReactSharedInternals.thrownErrors.push(error$0);
                }
                if (0 < ReactSharedInternals.thrownErrors.length) {
                  var _thrownError = aggregateErrors(ReactSharedInternals.thrownErrors);
                  ReactSharedInternals.thrownErrors.length = 0;
                  reject(_thrownError);
                }
              } else
                resolve(returnValue);
            }, function(error) {
              popActScope(prevActQueue, prevActScopeDepth);
              0 < ReactSharedInternals.thrownErrors.length ? (error = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(error)) : reject(error);
            });
          }
        };
      }
      var returnValue$jscomp$0 = result;
      popActScope(prevActQueue, prevActScopeDepth);
      prevActScopeDepth === 0 && (flushActQueue(queue), queue.length !== 0 && queueSeveralMicrotasks(function() {
        didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error("A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"));
      }), ReactSharedInternals.actQueue = null);
      if (0 < ReactSharedInternals.thrownErrors.length)
        throw callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
      return {
        then: function(resolve, reject) {
          didAwaitActCall = true;
          prevActScopeDepth === 0 ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
            return recursivelyFlushAsyncActWork(returnValue$jscomp$0, resolve, reject);
          })) : resolve(returnValue$jscomp$0);
        }
      };
    };
    exports.cache = function(fn) {
      return function() {
        return fn.apply(null, arguments);
      };
    };
    exports.cacheSignal = function() {
      return null;
    };
    exports.captureOwnerStack = function() {
      var getCurrentStack = ReactSharedInternals.getCurrentStack;
      return getCurrentStack === null ? null : getCurrentStack();
    };
    exports.cloneElement = function(element, config, children) {
      if (element === null || element === undefined)
        throw Error("The argument must be a React element, but you passed " + element + ".");
      var props = assign({}, element.props), key = element.key, owner = element._owner;
      if (config != null) {
        var JSCompiler_inline_result;
        a: {
          if (hasOwnProperty.call(config, "ref") && (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(config, "ref").get) && JSCompiler_inline_result.isReactWarning) {
            JSCompiler_inline_result = false;
            break a;
          }
          JSCompiler_inline_result = config.ref !== undefined;
        }
        JSCompiler_inline_result && (owner = getOwner());
        hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key);
        for (propName in config)
          !hasOwnProperty.call(config, propName) || propName === "key" || propName === "__self" || propName === "__source" || propName === "ref" && config.ref === undefined || (props[propName] = config[propName]);
      }
      var propName = arguments.length - 2;
      if (propName === 1)
        props.children = children;
      else if (1 < propName) {
        JSCompiler_inline_result = Array(propName);
        for (var i = 0;i < propName; i++)
          JSCompiler_inline_result[i] = arguments[i + 2];
        props.children = JSCompiler_inline_result;
      }
      props = ReactElement(element.type, key, props, owner, element._debugStack, element._debugTask);
      for (key = 2;key < arguments.length; key++)
        validateChildKeys(arguments[key]);
      return props;
    };
    exports.createContext = function(defaultValue) {
      defaultValue = {
        $$typeof: REACT_CONTEXT_TYPE,
        _currentValue: defaultValue,
        _currentValue2: defaultValue,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      };
      defaultValue.Provider = defaultValue;
      defaultValue.Consumer = {
        $$typeof: REACT_CONSUMER_TYPE,
        _context: defaultValue
      };
      defaultValue._currentRenderer = null;
      defaultValue._currentRenderer2 = null;
      return defaultValue;
    };
    exports.createElement = function(type, config, children) {
      for (var i = 2;i < arguments.length; i++)
        validateChildKeys(arguments[i]);
      i = {};
      var key = null;
      if (config != null)
        for (propName in didWarnAboutOldJSXRuntime || !("__self" in config) || "key" in config || (didWarnAboutOldJSXRuntime = true, console.warn("Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform")), hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key), config)
          hasOwnProperty.call(config, propName) && propName !== "key" && propName !== "__self" && propName !== "__source" && (i[propName] = config[propName]);
      var childrenLength = arguments.length - 2;
      if (childrenLength === 1)
        i.children = children;
      else if (1 < childrenLength) {
        for (var childArray = Array(childrenLength), _i = 0;_i < childrenLength; _i++)
          childArray[_i] = arguments[_i + 2];
        Object.freeze && Object.freeze(childArray);
        i.children = childArray;
      }
      if (type && type.defaultProps)
        for (propName in childrenLength = type.defaultProps, childrenLength)
          i[propName] === undefined && (i[propName] = childrenLength[propName]);
      key && defineKeyPropWarningGetter(i, typeof type === "function" ? type.displayName || type.name || "Unknown" : type);
      var propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
      return ReactElement(type, key, i, getOwner(), propName ? Error("react-stack-top-frame") : unknownOwnerDebugStack, propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
    exports.createRef = function() {
      var refObject = { current: null };
      Object.seal(refObject);
      return refObject;
    };
    exports.forwardRef = function(render) {
      render != null && render.$$typeof === REACT_MEMO_TYPE ? console.error("forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...)).") : typeof render !== "function" ? console.error("forwardRef requires a render function but was given %s.", render === null ? "null" : typeof render) : render.length !== 0 && render.length !== 2 && console.error("forwardRef render functions accept exactly two parameters: props and ref. %s", render.length === 1 ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined.");
      render != null && render.defaultProps != null && console.error("forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?");
      var elementType = { $$typeof: REACT_FORWARD_REF_TYPE, render }, ownName;
      Object.defineProperty(elementType, "displayName", {
        enumerable: false,
        configurable: true,
        get: function() {
          return ownName;
        },
        set: function(name) {
          ownName = name;
          render.name || render.displayName || (Object.defineProperty(render, "name", { value: name }), render.displayName = name);
        }
      });
      return elementType;
    };
    exports.isValidElement = isValidElement;
    exports.lazy = function(ctor) {
      ctor = { _status: -1, _result: ctor };
      var lazyType = {
        $$typeof: REACT_LAZY_TYPE,
        _payload: ctor,
        _init: lazyInitializer
      }, ioInfo = {
        name: "lazy",
        start: -1,
        end: -1,
        value: null,
        owner: null,
        debugStack: Error("react-stack-top-frame"),
        debugTask: console.createTask ? console.createTask("lazy()") : null
      };
      ctor._ioInfo = ioInfo;
      lazyType._debugInfo = [{ awaited: ioInfo }];
      return lazyType;
    };
    exports.memo = function(type, compare) {
      type == null && console.error("memo: The first argument must be a component. Instead received: %s", type === null ? "null" : typeof type);
      compare = {
        $$typeof: REACT_MEMO_TYPE,
        type,
        compare: compare === undefined ? null : compare
      };
      var ownName;
      Object.defineProperty(compare, "displayName", {
        enumerable: false,
        configurable: true,
        get: function() {
          return ownName;
        },
        set: function(name) {
          ownName = name;
          type.name || type.displayName || (Object.defineProperty(type, "name", { value: name }), type.displayName = name);
        }
      });
      return compare;
    };
    exports.startTransition = function(scope) {
      var prevTransition = ReactSharedInternals.T, currentTransition = {};
      currentTransition._updatedFibers = new Set;
      ReactSharedInternals.T = currentTransition;
      try {
        var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
        onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue);
        typeof returnValue === "object" && returnValue !== null && typeof returnValue.then === "function" && (ReactSharedInternals.asyncTransitions++, returnValue.then(releaseAsyncTransition, releaseAsyncTransition), returnValue.then(noop, reportGlobalError));
      } catch (error) {
        reportGlobalError(error);
      } finally {
        prevTransition === null && currentTransition._updatedFibers && (scope = currentTransition._updatedFibers.size, currentTransition._updatedFibers.clear(), 10 < scope && console.warn("Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table.")), prevTransition !== null && currentTransition.types !== null && (prevTransition.types !== null && prevTransition.types !== currentTransition.types && console.error("We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."), prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
      }
    };
    exports.unstable_useCacheRefresh = function() {
      return resolveDispatcher().useCacheRefresh();
    };
    exports.use = function(usable) {
      return resolveDispatcher().use(usable);
    };
    exports.useActionState = function(action, initialState, permalink) {
      return resolveDispatcher().useActionState(action, initialState, permalink);
    };
    exports.useCallback = function(callback, deps) {
      return resolveDispatcher().useCallback(callback, deps);
    };
    exports.useContext = function(Context) {
      var dispatcher = resolveDispatcher();
      Context.$$typeof === REACT_CONSUMER_TYPE && console.error("Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?");
      return dispatcher.useContext(Context);
    };
    exports.useDebugValue = function(value, formatterFn) {
      return resolveDispatcher().useDebugValue(value, formatterFn);
    };
    exports.useDeferredValue = function(value, initialValue) {
      return resolveDispatcher().useDeferredValue(value, initialValue);
    };
    exports.useEffect = function(create, deps) {
      create == null && console.warn("React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?");
      return resolveDispatcher().useEffect(create, deps);
    };
    exports.useEffectEvent = function(callback) {
      return resolveDispatcher().useEffectEvent(callback);
    };
    exports.useId = function() {
      return resolveDispatcher().useId();
    };
    exports.useImperativeHandle = function(ref, create, deps) {
      return resolveDispatcher().useImperativeHandle(ref, create, deps);
    };
    exports.useInsertionEffect = function(create, deps) {
      create == null && console.warn("React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?");
      return resolveDispatcher().useInsertionEffect(create, deps);
    };
    exports.useLayoutEffect = function(create, deps) {
      create == null && console.warn("React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?");
      return resolveDispatcher().useLayoutEffect(create, deps);
    };
    exports.useMemo = function(create, deps) {
      return resolveDispatcher().useMemo(create, deps);
    };
    exports.useOptimistic = function(passthrough, reducer) {
      return resolveDispatcher().useOptimistic(passthrough, reducer);
    };
    exports.useReducer = function(reducer, initialArg, init) {
      return resolveDispatcher().useReducer(reducer, initialArg, init);
    };
    exports.useRef = function(initialValue) {
      return resolveDispatcher().useRef(initialValue);
    };
    exports.useState = function(initialState) {
      return resolveDispatcher().useState(initialState);
    };
    exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
      return resolveDispatcher().useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    };
    exports.useTransition = function() {
      return resolveDispatcher().useTransition();
    };
    exports.version = "19.2.4";
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop === "function" && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
  })();
});

// ../../node_modules/react/index.js
var require_react = __commonJS((exports, module) => {
  var react_development = __toESM(require_react_development());
  if (false) {} else {
    module.exports = react_development;
  }
});

// ../../node_modules/react/cjs/react-jsx-dev-runtime.development.js
var require_react_jsx_dev_runtime_development = __commonJS((exports) => {
  var React = __toESM(require_react());
  (function() {
    function getComponentNameFromType(type) {
      if (type == null)
        return null;
      if (typeof type === "function")
        return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
      if (typeof type === "string")
        return type;
      switch (type) {
        case REACT_FRAGMENT_TYPE:
          return "Fragment";
        case REACT_PROFILER_TYPE:
          return "Profiler";
        case REACT_STRICT_MODE_TYPE:
          return "StrictMode";
        case REACT_SUSPENSE_TYPE:
          return "Suspense";
        case REACT_SUSPENSE_LIST_TYPE:
          return "SuspenseList";
        case REACT_ACTIVITY_TYPE:
          return "Activity";
      }
      if (typeof type === "object")
        switch (typeof type.tag === "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof) {
          case REACT_PORTAL_TYPE:
            return "Portal";
          case REACT_CONTEXT_TYPE:
            return type.displayName || "Context";
          case REACT_CONSUMER_TYPE:
            return (type._context.displayName || "Context") + ".Consumer";
          case REACT_FORWARD_REF_TYPE:
            var innerType = type.render;
            type = type.displayName;
            type || (type = innerType.displayName || innerType.name || "", type = type !== "" ? "ForwardRef(" + type + ")" : "ForwardRef");
            return type;
          case REACT_MEMO_TYPE:
            return innerType = type.displayName || null, innerType !== null ? innerType : getComponentNameFromType(type.type) || "Memo";
          case REACT_LAZY_TYPE:
            innerType = type._payload;
            type = type._init;
            try {
              return getComponentNameFromType(type(innerType));
            } catch (x) {}
        }
      return null;
    }
    function testStringCoercion(value) {
      return "" + value;
    }
    function checkKeyStringCoercion(value) {
      try {
        testStringCoercion(value);
        var JSCompiler_inline_result = false;
      } catch (e) {
        JSCompiler_inline_result = true;
      }
      if (JSCompiler_inline_result) {
        JSCompiler_inline_result = console;
        var JSCompiler_temp_const = JSCompiler_inline_result.error;
        var JSCompiler_inline_result$jscomp$0 = typeof Symbol === "function" && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
        JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
        return testStringCoercion(value);
      }
    }
    function getTaskName(type) {
      if (type === REACT_FRAGMENT_TYPE)
        return "<>";
      if (typeof type === "object" && type !== null && type.$$typeof === REACT_LAZY_TYPE)
        return "<...>";
      try {
        var name = getComponentNameFromType(type);
        return name ? "<" + name + ">" : "<...>";
      } catch (x) {
        return "<...>";
      }
    }
    function getOwner() {
      var dispatcher = ReactSharedInternals.A;
      return dispatcher === null ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
      return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
      if (hasOwnProperty.call(config, "key")) {
        var getter = Object.getOwnPropertyDescriptor(config, "key").get;
        if (getter && getter.isReactWarning)
          return false;
      }
      return config.key !== undefined;
    }
    function defineKeyPropWarningGetter(props, displayName) {
      function warnAboutAccessingKey() {
        specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
      }
      warnAboutAccessingKey.isReactWarning = true;
      Object.defineProperty(props, "key", {
        get: warnAboutAccessingKey,
        configurable: true
      });
    }
    function elementRefGetterWithDeprecationWarning() {
      var componentName = getComponentNameFromType(this.type);
      didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
      componentName = this.props.ref;
      return componentName !== undefined ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
      var refProp = props.ref;
      type = {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        props,
        _owner: owner
      };
      (refProp !== undefined ? refProp : null) !== null ? Object.defineProperty(type, "ref", {
        enumerable: false,
        get: elementRefGetterWithDeprecationWarning
      }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
      type._store = {};
      Object.defineProperty(type._store, "validated", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: 0
      });
      Object.defineProperty(type, "_debugInfo", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: null
      });
      Object.defineProperty(type, "_debugStack", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: debugStack
      });
      Object.defineProperty(type, "_debugTask", {
        configurable: false,
        enumerable: false,
        writable: true,
        value: debugTask
      });
      Object.freeze && (Object.freeze(type.props), Object.freeze(type));
      return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
      var children = config.children;
      if (children !== undefined)
        if (isStaticChildren)
          if (isArrayImpl(children)) {
            for (isStaticChildren = 0;isStaticChildren < children.length; isStaticChildren++)
              validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
          } else
            console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else
          validateChildKeys(children);
      if (hasOwnProperty.call(config, "key")) {
        children = getComponentNameFromType(type);
        var keys = Object.keys(config).filter(function(k) {
          return k !== "key";
        });
        isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
        didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = true);
      }
      children = null;
      maybeKey !== undefined && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
      hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
      if ("key" in config) {
        maybeKey = {};
        for (var propName in config)
          propName !== "key" && (maybeKey[propName] = config[propName]);
      } else
        maybeKey = config;
      children && defineKeyPropWarningGetter(maybeKey, typeof type === "function" ? type.displayName || type.name || "Unknown" : type);
      return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node2) {
      isValidElement(node2) ? node2._store && (node2._store.validated = 1) : typeof node2 === "object" && node2 !== null && node2.$$typeof === REACT_LAZY_TYPE && (node2._payload.status === "fulfilled" ? isValidElement(node2._payload.value) && node2._payload.value._store && (node2._payload.value._store.validated = 1) : node2._store && (node2._store.validated = 1));
    }
    function isValidElement(object) {
      return typeof object === "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
      return null;
    };
    React = {
      react_stack_bottom_frame: function(callStackForError) {
        return callStackForError();
      }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
      var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
      return jsxDEVImpl(type, config, maybeKey, isStaticChildren, trackActualOwner ? Error("react-stack-top-frame") : unknownOwnerDebugStack, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
  })();
});

// ../../node_modules/react/jsx-dev-runtime.js
var require_jsx_dev_runtime = __commonJS((exports, module) => {
  var react_jsx_dev_runtime_development = __toESM(require_react_jsx_dev_runtime_development());
  if (false) {} else {
    module.exports = react_jsx_dev_runtime_development;
  }
});

// src/molecules/FeedSection/FeedSection.tsx
var React2 = __toESM(require_react(), 1);

// ../../node_modules/@emotion/sheet/dist/emotion-sheet.development.esm.js
var isDevelopment = true;
function sheetForTag(tag) {
  if (tag.sheet) {
    return tag.sheet;
  }
  for (var i = 0;i < document.styleSheets.length; i++) {
    if (document.styleSheets[i].ownerNode === tag) {
      return document.styleSheets[i];
    }
  }
  return;
}
function createStyleElement(options) {
  var tag = document.createElement("style");
  tag.setAttribute("data-emotion", options.key);
  if (options.nonce !== undefined) {
    tag.setAttribute("nonce", options.nonce);
  }
  tag.appendChild(document.createTextNode(""));
  tag.setAttribute("data-s", "");
  return tag;
}
var StyleSheet = /* @__PURE__ */ function() {
  function StyleSheet2(options) {
    var _this = this;
    this._insertTag = function(tag) {
      var before;
      if (_this.tags.length === 0) {
        if (_this.insertionPoint) {
          before = _this.insertionPoint.nextSibling;
        } else if (_this.prepend) {
          before = _this.container.firstChild;
        } else {
          before = _this.before;
        }
      } else {
        before = _this.tags[_this.tags.length - 1].nextSibling;
      }
      _this.container.insertBefore(tag, before);
      _this.tags.push(tag);
    };
    this.isSpeedy = options.speedy === undefined ? !isDevelopment : options.speedy;
    this.tags = [];
    this.ctr = 0;
    this.nonce = options.nonce;
    this.key = options.key;
    this.container = options.container;
    this.prepend = options.prepend;
    this.insertionPoint = options.insertionPoint;
    this.before = null;
  }
  var _proto = StyleSheet2.prototype;
  _proto.hydrate = function hydrate(nodes) {
    nodes.forEach(this._insertTag);
  };
  _proto.insert = function insert(rule) {
    if (this.ctr % (this.isSpeedy ? 65000 : 1) === 0) {
      this._insertTag(createStyleElement(this));
    }
    var tag = this.tags[this.tags.length - 1];
    {
      var isImportRule = rule.charCodeAt(0) === 64 && rule.charCodeAt(1) === 105;
      if (isImportRule && this._alreadyInsertedOrderInsensitiveRule) {
        console.error(`You're attempting to insert the following rule:
` + rule + "\n\n`@import` rules must be before all other types of rules in a stylesheet but other rules have already been inserted. Please ensure that `@import` rules are before all other rules.");
      }
      this._alreadyInsertedOrderInsensitiveRule = this._alreadyInsertedOrderInsensitiveRule || !isImportRule;
    }
    if (this.isSpeedy) {
      var sheet = sheetForTag(tag);
      try {
        sheet.insertRule(rule, sheet.cssRules.length);
      } catch (e) {
        if (!/:(-moz-placeholder|-moz-focus-inner|-moz-focusring|-ms-input-placeholder|-moz-read-write|-moz-read-only|-ms-clear|-ms-expand|-ms-reveal){/.test(rule)) {
          console.error('There was a problem inserting the following rule: "' + rule + '"', e);
        }
      }
    } else {
      tag.appendChild(document.createTextNode(rule));
    }
    this.ctr++;
  };
  _proto.flush = function flush() {
    this.tags.forEach(function(tag) {
      var _tag$parentNode;
      return (_tag$parentNode = tag.parentNode) == null ? undefined : _tag$parentNode.removeChild(tag);
    });
    this.tags = [];
    this.ctr = 0;
    {
      this._alreadyInsertedOrderInsensitiveRule = false;
    }
  };
  return StyleSheet2;
}();

// ../../node_modules/stylis/src/Enum.js
var MS = "-ms-";
var MOZ = "-moz-";
var WEBKIT = "-webkit-";
var COMMENT = "comm";
var RULESET = "rule";
var DECLARATION = "decl";
var IMPORT = "@import";
var KEYFRAMES = "@keyframes";
var LAYER = "@layer";

// ../../node_modules/stylis/src/Utility.js
var abs = Math.abs;
var from = String.fromCharCode;
var assign = Object.assign;
function hash(value, length) {
  return charat(value, 0) ^ 45 ? (((length << 2 ^ charat(value, 0)) << 2 ^ charat(value, 1)) << 2 ^ charat(value, 2)) << 2 ^ charat(value, 3) : 0;
}
function trim(value) {
  return value.trim();
}
function match(value, pattern) {
  return (value = pattern.exec(value)) ? value[0] : value;
}
function replace(value, pattern, replacement) {
  return value.replace(pattern, replacement);
}
function indexof(value, search) {
  return value.indexOf(search);
}
function charat(value, index) {
  return value.charCodeAt(index) | 0;
}
function substr(value, begin, end) {
  return value.slice(begin, end);
}
function strlen(value) {
  return value.length;
}
function sizeof(value) {
  return value.length;
}
function append(value, array) {
  return array.push(value), value;
}
function combine(array, callback) {
  return array.map(callback).join("");
}

// ../../node_modules/stylis/src/Tokenizer.js
var line = 1;
var column = 1;
var length = 0;
var position = 0;
var character = 0;
var characters = "";
function node(value, root, parent, type, props, children, length2) {
  return { value, root, parent, type, props, children, line, column, length: length2, return: "" };
}
function copy(root, props) {
  return assign(node("", null, null, "", null, null, 0), root, { length: -root.length }, props);
}
function char() {
  return character;
}
function prev() {
  character = position > 0 ? charat(characters, --position) : 0;
  if (column--, character === 10)
    column = 1, line--;
  return character;
}
function next() {
  character = position < length ? charat(characters, position++) : 0;
  if (column++, character === 10)
    column = 1, line++;
  return character;
}
function peek() {
  return charat(characters, position);
}
function caret() {
  return position;
}
function slice(begin, end) {
  return substr(characters, begin, end);
}
function token(type) {
  switch (type) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function alloc(value) {
  return line = column = 1, length = strlen(characters = value), position = 0, [];
}
function dealloc(value) {
  return characters = "", value;
}
function delimit(type) {
  return trim(slice(position - 1, delimiter(type === 91 ? type + 2 : type === 40 ? type + 1 : type)));
}
function whitespace(type) {
  while (character = peek())
    if (character < 33)
      next();
    else
      break;
  return token(type) > 2 || token(character) > 3 ? "" : " ";
}
function escaping(index, count) {
  while (--count && next())
    if (character < 48 || character > 102 || character > 57 && character < 65 || character > 70 && character < 97)
      break;
  return slice(index, caret() + (count < 6 && peek() == 32 && next() == 32));
}
function delimiter(type) {
  while (next())
    switch (character) {
      case type:
        return position;
      case 34:
      case 39:
        if (type !== 34 && type !== 39)
          delimiter(character);
        break;
      case 40:
        if (type === 41)
          delimiter(type);
        break;
      case 92:
        next();
        break;
    }
  return position;
}
function commenter(type, index) {
  while (next())
    if (type + character === 47 + 10)
      break;
    else if (type + character === 42 + 42 && peek() === 47)
      break;
  return "/*" + slice(index, position - 1) + "*" + from(type === 47 ? type : next());
}
function identifier(index) {
  while (!token(peek()))
    next();
  return slice(index, position);
}

// ../../node_modules/stylis/src/Parser.js
function compile(value) {
  return dealloc(parse("", null, null, null, [""], value = alloc(value), 0, [0], value));
}
function parse(value, root, parent, rule, rules, rulesets, pseudo, points, declarations) {
  var index = 0;
  var offset = 0;
  var length2 = pseudo;
  var atrule = 0;
  var property = 0;
  var previous = 0;
  var variable = 1;
  var scanning = 1;
  var ampersand = 1;
  var character2 = 0;
  var type = "";
  var props = rules;
  var children = rulesets;
  var reference = rule;
  var characters2 = type;
  while (scanning)
    switch (previous = character2, character2 = next()) {
      case 40:
        if (previous != 108 && charat(characters2, length2 - 1) == 58) {
          if (indexof(characters2 += replace(delimit(character2), "&", "&\f"), "&\f") != -1)
            ampersand = -1;
          break;
        }
      case 34:
      case 39:
      case 91:
        characters2 += delimit(character2);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        characters2 += whitespace(previous);
        break;
      case 92:
        characters2 += escaping(caret() - 1, 7);
        continue;
      case 47:
        switch (peek()) {
          case 42:
          case 47:
            append(comment(commenter(next(), caret()), root, parent), declarations);
            break;
          default:
            characters2 += "/";
        }
        break;
      case 123 * variable:
        points[index++] = strlen(characters2) * ampersand;
      case 125 * variable:
      case 59:
      case 0:
        switch (character2) {
          case 0:
          case 125:
            scanning = 0;
          case 59 + offset:
            if (ampersand == -1)
              characters2 = replace(characters2, /\f/g, "");
            if (property > 0 && strlen(characters2) - length2)
              append(property > 32 ? declaration(characters2 + ";", rule, parent, length2 - 1) : declaration(replace(characters2, " ", "") + ";", rule, parent, length2 - 2), declarations);
            break;
          case 59:
            characters2 += ";";
          default:
            append(reference = ruleset(characters2, root, parent, index, offset, rules, points, type, props = [], children = [], length2), rulesets);
            if (character2 === 123)
              if (offset === 0)
                parse(characters2, root, reference, reference, props, rulesets, length2, points, children);
              else
                switch (atrule === 99 && charat(characters2, 3) === 110 ? 100 : atrule) {
                  case 100:
                  case 108:
                  case 109:
                  case 115:
                    parse(value, reference, reference, rule && append(ruleset(value, reference, reference, 0, 0, rules, points, type, rules, props = [], length2), children), rules, children, length2, points, rule ? props : children);
                    break;
                  default:
                    parse(characters2, reference, reference, reference, [""], children, 0, points, children);
                }
        }
        index = offset = property = 0, variable = ampersand = 1, type = characters2 = "", length2 = pseudo;
        break;
      case 58:
        length2 = 1 + strlen(characters2), property = previous;
      default:
        if (variable < 1) {
          if (character2 == 123)
            --variable;
          else if (character2 == 125 && variable++ == 0 && prev() == 125)
            continue;
        }
        switch (characters2 += from(character2), character2 * variable) {
          case 38:
            ampersand = offset > 0 ? 1 : (characters2 += "\f", -1);
            break;
          case 44:
            points[index++] = (strlen(characters2) - 1) * ampersand, ampersand = 1;
            break;
          case 64:
            if (peek() === 45)
              characters2 += delimit(next());
            atrule = peek(), offset = length2 = strlen(type = characters2 += identifier(caret())), character2++;
            break;
          case 45:
            if (previous === 45 && strlen(characters2) == 2)
              variable = 0;
        }
    }
  return rulesets;
}
function ruleset(value, root, parent, index, offset, rules, points, type, props, children, length2) {
  var post = offset - 1;
  var rule = offset === 0 ? rules : [""];
  var size = sizeof(rule);
  for (var i = 0, j = 0, k = 0;i < index; ++i)
    for (var x = 0, y = substr(value, post + 1, post = abs(j = points[i])), z = value;x < size; ++x)
      if (z = trim(j > 0 ? rule[x] + " " + y : replace(y, /&\f/g, rule[x])))
        props[k++] = z;
  return node(value, root, parent, offset === 0 ? RULESET : type, props, children, length2);
}
function comment(value, root, parent) {
  return node(value, root, parent, COMMENT, from(char()), substr(value, 2, -2), 0);
}
function declaration(value, root, parent, length2) {
  return node(value, root, parent, DECLARATION, substr(value, 0, length2), substr(value, length2 + 1, -1), length2);
}

// ../../node_modules/stylis/src/Serializer.js
function serialize(children, callback) {
  var output = "";
  var length2 = sizeof(children);
  for (var i = 0;i < length2; i++)
    output += callback(children[i], i, children, callback) || "";
  return output;
}
function stringify(element, index, children, callback) {
  switch (element.type) {
    case LAYER:
      if (element.children.length)
        break;
    case IMPORT:
    case DECLARATION:
      return element.return = element.return || element.value;
    case COMMENT:
      return "";
    case KEYFRAMES:
      return element.return = element.value + "{" + serialize(element.children, callback) + "}";
    case RULESET:
      element.value = element.props.join(",");
  }
  return strlen(children = serialize(element.children, callback)) ? element.return = element.value + "{" + children + "}" : "";
}

// ../../node_modules/stylis/src/Middleware.js
function middleware(collection) {
  var length2 = sizeof(collection);
  return function(element, index, children, callback) {
    var output = "";
    for (var i = 0;i < length2; i++)
      output += collection[i](element, index, children, callback) || "";
    return output;
  };
}

// ../../node_modules/@emotion/memoize/dist/emotion-memoize.esm.js
function memoize(fn) {
  var cache = Object.create(null);
  return function(arg) {
    if (cache[arg] === undefined)
      cache[arg] = fn(arg);
    return cache[arg];
  };
}

// ../../node_modules/@emotion/cache/dist/emotion-cache.browser.development.esm.js
var identifierWithPointTracking = function identifierWithPointTracking2(begin, points, index) {
  var previous = 0;
  var character2 = 0;
  while (true) {
    previous = character2;
    character2 = peek();
    if (previous === 38 && character2 === 12) {
      points[index] = 1;
    }
    if (token(character2)) {
      break;
    }
    next();
  }
  return slice(begin, position);
};
var toRules = function toRules2(parsed, points) {
  var index = -1;
  var character2 = 44;
  do {
    switch (token(character2)) {
      case 0:
        if (character2 === 38 && peek() === 12) {
          points[index] = 1;
        }
        parsed[index] += identifierWithPointTracking(position - 1, points, index);
        break;
      case 2:
        parsed[index] += delimit(character2);
        break;
      case 4:
        if (character2 === 44) {
          parsed[++index] = peek() === 58 ? "&\f" : "";
          points[index] = parsed[index].length;
          break;
        }
      default:
        parsed[index] += from(character2);
    }
  } while (character2 = next());
  return parsed;
};
var getRules = function getRules2(value, points) {
  return dealloc(toRules(alloc(value), points));
};
var fixedElements = /* @__PURE__ */ new WeakMap;
var compat = function compat2(element) {
  if (element.type !== "rule" || !element.parent || element.length < 1) {
    return;
  }
  var value = element.value;
  var parent = element.parent;
  var isImplicitRule = element.column === parent.column && element.line === parent.line;
  while (parent.type !== "rule") {
    parent = parent.parent;
    if (!parent)
      return;
  }
  if (element.props.length === 1 && value.charCodeAt(0) !== 58 && !fixedElements.get(parent)) {
    return;
  }
  if (isImplicitRule) {
    return;
  }
  fixedElements.set(element, true);
  var points = [];
  var rules = getRules(value, points);
  var parentRules = parent.props;
  for (var i = 0, k = 0;i < rules.length; i++) {
    for (var j = 0;j < parentRules.length; j++, k++) {
      element.props[k] = points[i] ? rules[i].replace(/&\f/g, parentRules[j]) : parentRules[j] + " " + rules[i];
    }
  }
};
var removeLabel = function removeLabel2(element) {
  if (element.type === "decl") {
    var value = element.value;
    if (value.charCodeAt(0) === 108 && value.charCodeAt(2) === 98) {
      element["return"] = "";
      element.value = "";
    }
  }
};
var ignoreFlag = "emotion-disable-server-rendering-unsafe-selector-warning-please-do-not-use-this-the-warning-exists-for-a-reason";
var isIgnoringComment = function isIgnoringComment2(element) {
  return element.type === "comm" && element.children.indexOf(ignoreFlag) > -1;
};
var createUnsafeSelectorsAlarm = function createUnsafeSelectorsAlarm2(cache) {
  return function(element, index, children) {
    if (element.type !== "rule" || cache.compat)
      return;
    var unsafePseudoClasses = element.value.match(/(:first|:nth|:nth-last)-child/g);
    if (unsafePseudoClasses) {
      var isNested = !!element.parent;
      var commentContainer = isNested ? element.parent.children : children;
      for (var i = commentContainer.length - 1;i >= 0; i--) {
        var node2 = commentContainer[i];
        if (node2.line < element.line) {
          break;
        }
        if (node2.column < element.column) {
          if (isIgnoringComment(node2)) {
            return;
          }
          break;
        }
      }
      unsafePseudoClasses.forEach(function(unsafePseudoClass) {
        console.error('The pseudo class "' + unsafePseudoClass + '" is potentially unsafe when doing server-side rendering. Try changing it to "' + unsafePseudoClass.split("-child")[0] + '-of-type".');
      });
    }
  };
};
var isImportRule = function isImportRule2(element) {
  return element.type.charCodeAt(1) === 105 && element.type.charCodeAt(0) === 64;
};
var isPrependedWithRegularRules = function isPrependedWithRegularRules2(index, children) {
  for (var i = index - 1;i >= 0; i--) {
    if (!isImportRule(children[i])) {
      return true;
    }
  }
  return false;
};
var nullifyElement = function nullifyElement2(element) {
  element.type = "";
  element.value = "";
  element["return"] = "";
  element.children = "";
  element.props = "";
};
var incorrectImportAlarm = function incorrectImportAlarm2(element, index, children) {
  if (!isImportRule(element)) {
    return;
  }
  if (element.parent) {
    console.error("`@import` rules can't be nested inside other rules. Please move it to the top level and put it before regular rules. Keep in mind that they can only be used within global styles.");
    nullifyElement(element);
  } else if (isPrependedWithRegularRules(index, children)) {
    console.error("`@import` rules can't be after other rules. Please put your `@import` rules before your other rules.");
    nullifyElement(element);
  }
};
function prefix(value, length2) {
  switch (hash(value, length2)) {
    case 5103:
      return WEBKIT + "print-" + value + value;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return WEBKIT + value + value;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return WEBKIT + value + MOZ + value + MS + value + value;
    case 6828:
    case 4268:
      return WEBKIT + value + MS + value + value;
    case 6165:
      return WEBKIT + value + MS + "flex-" + value + value;
    case 5187:
      return WEBKIT + value + replace(value, /(\w+).+(:[^]+)/, WEBKIT + "box-$1$2" + MS + "flex-$1$2") + value;
    case 5443:
      return WEBKIT + value + MS + "flex-item-" + replace(value, /flex-|-self/, "") + value;
    case 4675:
      return WEBKIT + value + MS + "flex-line-pack" + replace(value, /align-content|flex-|-self/, "") + value;
    case 5548:
      return WEBKIT + value + MS + replace(value, "shrink", "negative") + value;
    case 5292:
      return WEBKIT + value + MS + replace(value, "basis", "preferred-size") + value;
    case 6060:
      return WEBKIT + "box-" + replace(value, "-grow", "") + WEBKIT + value + MS + replace(value, "grow", "positive") + value;
    case 4554:
      return WEBKIT + replace(value, /([^-])(transform)/g, "$1" + WEBKIT + "$2") + value;
    case 6187:
      return replace(replace(replace(value, /(zoom-|grab)/, WEBKIT + "$1"), /(image-set)/, WEBKIT + "$1"), value, "") + value;
    case 5495:
    case 3959:
      return replace(value, /(image-set\([^]*)/, WEBKIT + "$1" + "$`$1");
    case 4968:
      return replace(replace(value, /(.+:)(flex-)?(.*)/, WEBKIT + "box-pack:$3" + MS + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + WEBKIT + value + value;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return replace(value, /(.+)-inline(.+)/, WEBKIT + "$1$2") + value;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (strlen(value) - 1 - length2 > 6)
        switch (charat(value, length2 + 1)) {
          case 109:
            if (charat(value, length2 + 4) !== 45)
              break;
          case 102:
            return replace(value, /(.+:)(.+)-([^]+)/, "$1" + WEBKIT + "$2-$3" + "$1" + MOZ + (charat(value, length2 + 3) == 108 ? "$3" : "$2-$3")) + value;
          case 115:
            return ~indexof(value, "stretch") ? prefix(replace(value, "stretch", "fill-available"), length2) + value : value;
        }
      break;
    case 4949:
      if (charat(value, length2 + 1) !== 115)
        break;
    case 6444:
      switch (charat(value, strlen(value) - 3 - (~indexof(value, "!important") && 10))) {
        case 107:
          return replace(value, ":", ":" + WEBKIT) + value;
        case 101:
          return replace(value, /(.+:)([^;!]+)(;|!.+)?/, "$1" + WEBKIT + (charat(value, 14) === 45 ? "inline-" : "") + "box$3" + "$1" + WEBKIT + "$2$3" + "$1" + MS + "$2box$3") + value;
      }
      break;
    case 5936:
      switch (charat(value, length2 + 11)) {
        case 114:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb") + value;
        case 108:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "tb-rl") + value;
        case 45:
          return WEBKIT + value + MS + replace(value, /[svh]\w+-[tblr]{2}/, "lr") + value;
      }
      return WEBKIT + value + MS + value + value;
  }
  return value;
}
var prefixer = function prefixer2(element, index, children, callback) {
  if (element.length > -1) {
    if (!element["return"])
      switch (element.type) {
        case DECLARATION:
          element["return"] = prefix(element.value, element.length);
          break;
        case KEYFRAMES:
          return serialize([copy(element, {
            value: replace(element.value, "@", "@" + WEBKIT)
          })], callback);
        case RULESET:
          if (element.length)
            return combine(element.props, function(value) {
              switch (match(value, /(::plac\w+|:read-\w+)/)) {
                case ":read-only":
                case ":read-write":
                  return serialize([copy(element, {
                    props: [replace(value, /:(read-\w+)/, ":" + MOZ + "$1")]
                  })], callback);
                case "::placeholder":
                  return serialize([copy(element, {
                    props: [replace(value, /:(plac\w+)/, ":" + WEBKIT + "input-$1")]
                  }), copy(element, {
                    props: [replace(value, /:(plac\w+)/, ":" + MOZ + "$1")]
                  }), copy(element, {
                    props: [replace(value, /:(plac\w+)/, MS + "input-$1")]
                  })], callback);
              }
              return "";
            });
      }
  }
};
var defaultStylisPlugins = [prefixer];
var getSourceMap;
{
  sourceMapPattern = /\/\*#\ssourceMappingURL=data:application\/json;\S+\s+\*\//g;
  getSourceMap = function getSourceMap2(styles) {
    var matches = styles.match(sourceMapPattern);
    if (!matches)
      return;
    return matches[matches.length - 1];
  };
}
var sourceMapPattern;
var createCache = function createCache2(options) {
  var key = options.key;
  if (!key) {
    throw new Error("You have to configure `key` for your cache. Please make sure it's unique (and not equal to 'css') as it's used for linking styles to your cache.\n" + `If multiple caches share the same key they might "fight" for each other's style elements.`);
  }
  if (key === "css") {
    var ssrStyles = document.querySelectorAll("style[data-emotion]:not([data-s])");
    Array.prototype.forEach.call(ssrStyles, function(node2) {
      var dataEmotionAttribute = node2.getAttribute("data-emotion");
      if (dataEmotionAttribute.indexOf(" ") === -1) {
        return;
      }
      document.head.appendChild(node2);
      node2.setAttribute("data-s", "");
    });
  }
  var stylisPlugins = options.stylisPlugins || defaultStylisPlugins;
  {
    if (/[^a-z-]/.test(key)) {
      throw new Error('Emotion key must only contain lower case alphabetical characters and - but "' + key + '" was passed');
    }
  }
  var inserted = {};
  var container;
  var nodesToHydrate = [];
  {
    container = options.container || document.head;
    Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="' + key + ' "]'), function(node2) {
      var attrib = node2.getAttribute("data-emotion").split(" ");
      for (var i = 1;i < attrib.length; i++) {
        inserted[attrib[i]] = true;
      }
      nodesToHydrate.push(node2);
    });
  }
  var _insert;
  var omnipresentPlugins = [compat, removeLabel];
  {
    omnipresentPlugins.push(createUnsafeSelectorsAlarm({
      get compat() {
        return cache.compat;
      }
    }), incorrectImportAlarm);
  }
  {
    var currentSheet;
    var finalizingPlugins = [stringify, function(element) {
      if (!element.root) {
        if (element["return"]) {
          currentSheet.insert(element["return"]);
        } else if (element.value && element.type !== COMMENT) {
          currentSheet.insert(element.value + "{}");
        }
      }
    }];
    var serializer = middleware(omnipresentPlugins.concat(stylisPlugins, finalizingPlugins));
    var stylis = function stylis2(styles) {
      return serialize(compile(styles), serializer);
    };
    _insert = function insert(selector, serialized, sheet, shouldCache) {
      currentSheet = sheet;
      if (getSourceMap) {
        var sourceMap = getSourceMap(serialized.styles);
        if (sourceMap) {
          currentSheet = {
            insert: function insert2(rule) {
              sheet.insert(rule + sourceMap);
            }
          };
        }
      }
      stylis(selector ? selector + "{" + serialized.styles + "}" : serialized.styles);
      if (shouldCache) {
        cache.inserted[serialized.name] = true;
      }
    };
  }
  var cache = {
    key,
    sheet: new StyleSheet({
      key,
      container,
      nonce: options.nonce,
      speedy: options.speedy,
      prepend: options.prepend,
      insertionPoint: options.insertionPoint
    }),
    nonce: options.nonce,
    inserted,
    registered: {},
    insert: _insert
  };
  cache.sheet.hydrate(nodesToHydrate);
  return cache;
};

// ../../node_modules/@emotion/hash/dist/emotion-hash.esm.js
function murmur2(str) {
  var h = 0;
  var k, i = 0, len = str.length;
  for (;len >= 4; ++i, len -= 4) {
    k = str.charCodeAt(i) & 255 | (str.charCodeAt(++i) & 255) << 8 | (str.charCodeAt(++i) & 255) << 16 | (str.charCodeAt(++i) & 255) << 24;
    k = (k & 65535) * 1540483477 + ((k >>> 16) * 59797 << 16);
    k ^= k >>> 24;
    h = (k & 65535) * 1540483477 + ((k >>> 16) * 59797 << 16) ^ (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
  }
  switch (len) {
    case 3:
      h ^= (str.charCodeAt(i + 2) & 255) << 16;
    case 2:
      h ^= (str.charCodeAt(i + 1) & 255) << 8;
    case 1:
      h ^= str.charCodeAt(i) & 255;
      h = (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
  }
  h ^= h >>> 13;
  h = (h & 65535) * 1540483477 + ((h >>> 16) * 59797 << 16);
  return ((h ^ h >>> 15) >>> 0).toString(36);
}

// ../../node_modules/@emotion/unitless/dist/emotion-unitless.esm.js
var unitlessKeys = {
  animationIterationCount: 1,
  aspectRatio: 1,
  borderImageOutset: 1,
  borderImageSlice: 1,
  borderImageWidth: 1,
  boxFlex: 1,
  boxFlexGroup: 1,
  boxOrdinalGroup: 1,
  columnCount: 1,
  columns: 1,
  flex: 1,
  flexGrow: 1,
  flexPositive: 1,
  flexShrink: 1,
  flexNegative: 1,
  flexOrder: 1,
  gridRow: 1,
  gridRowEnd: 1,
  gridRowSpan: 1,
  gridRowStart: 1,
  gridColumn: 1,
  gridColumnEnd: 1,
  gridColumnSpan: 1,
  gridColumnStart: 1,
  msGridRow: 1,
  msGridRowSpan: 1,
  msGridColumn: 1,
  msGridColumnSpan: 1,
  fontWeight: 1,
  lineHeight: 1,
  opacity: 1,
  order: 1,
  orphans: 1,
  scale: 1,
  tabSize: 1,
  widows: 1,
  zIndex: 1,
  zoom: 1,
  WebkitLineClamp: 1,
  fillOpacity: 1,
  floodOpacity: 1,
  stopOpacity: 1,
  strokeDasharray: 1,
  strokeDashoffset: 1,
  strokeMiterlimit: 1,
  strokeOpacity: 1,
  strokeWidth: 1
};

// ../../node_modules/@emotion/serialize/dist/emotion-serialize.development.esm.js
var isDevelopment2 = true;
var ILLEGAL_ESCAPE_SEQUENCE_ERROR = `You have illegal escape sequence in your template literal, most likely inside content's property value.
Because you write your CSS inside a JavaScript string you actually have to do double escaping, so for example "content: '\\00d7';" should become "content: '\\\\00d7';".
You can read more about this here:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#ES2018_revision_of_illegal_escape_sequences`;
var UNDEFINED_AS_OBJECT_KEY_ERROR = "You have passed in falsy value as style object's key (can happen when in example you pass unexported component as computed key).";
var hyphenateRegex = /[A-Z]|^ms/g;
var animationRegex = /_EMO_([^_]+?)_([^]*?)_EMO_/g;
var isCustomProperty = function isCustomProperty2(property) {
  return property.charCodeAt(1) === 45;
};
var isProcessableValue = function isProcessableValue2(value) {
  return value != null && typeof value !== "boolean";
};
var processStyleName = /* @__PURE__ */ memoize(function(styleName) {
  return isCustomProperty(styleName) ? styleName : styleName.replace(hyphenateRegex, "-$&").toLowerCase();
});
var processStyleValue = function processStyleValue2(key, value) {
  switch (key) {
    case "animation":
    case "animationName": {
      if (typeof value === "string") {
        return value.replace(animationRegex, function(match2, p1, p2) {
          cursor = {
            name: p1,
            styles: p2,
            next: cursor
          };
          return p1;
        });
      }
    }
  }
  if (unitlessKeys[key] !== 1 && !isCustomProperty(key) && typeof value === "number" && value !== 0) {
    return value + "px";
  }
  return value;
};
{
  contentValuePattern = /(var|attr|counters?|url|element|(((repeating-)?(linear|radial))|conic)-gradient)\(|(no-)?(open|close)-quote/;
  contentValues = ["normal", "none", "initial", "inherit", "unset"];
  oldProcessStyleValue = processStyleValue;
  msPattern = /^-ms-/;
  hyphenPattern = /-(.)/g;
  hyphenatedCache = {};
  processStyleValue = function processStyleValue3(key, value) {
    if (key === "content") {
      if (typeof value !== "string" || contentValues.indexOf(value) === -1 && !contentValuePattern.test(value) && (value.charAt(0) !== value.charAt(value.length - 1) || value.charAt(0) !== '"' && value.charAt(0) !== "'")) {
        throw new Error("You seem to be using a value for 'content' without quotes, try replacing it with `content: '\"" + value + "\"'`");
      }
    }
    var processed = oldProcessStyleValue(key, value);
    if (processed !== "" && !isCustomProperty(key) && key.indexOf("-") !== -1 && hyphenatedCache[key] === undefined) {
      hyphenatedCache[key] = true;
      console.error("Using kebab-case for css properties in objects is not supported. Did you mean " + key.replace(msPattern, "ms-").replace(hyphenPattern, function(str, _char) {
        return _char.toUpperCase();
      }) + "?");
    }
    return processed;
  };
}
var contentValuePattern;
var contentValues;
var oldProcessStyleValue;
var msPattern;
var hyphenPattern;
var hyphenatedCache;
var noComponentSelectorMessage = "Component selectors can only be used in conjunction with " + "@emotion/babel-plugin, the swc Emotion plugin, or another Emotion-aware " + "compiler transform.";
function handleInterpolation(mergedProps, registered, interpolation) {
  if (interpolation == null) {
    return "";
  }
  var componentSelector = interpolation;
  if (componentSelector.__emotion_styles !== undefined) {
    if (String(componentSelector) === "NO_COMPONENT_SELECTOR") {
      throw new Error(noComponentSelectorMessage);
    }
    return componentSelector;
  }
  switch (typeof interpolation) {
    case "boolean": {
      return "";
    }
    case "object": {
      var keyframes = interpolation;
      if (keyframes.anim === 1) {
        cursor = {
          name: keyframes.name,
          styles: keyframes.styles,
          next: cursor
        };
        return keyframes.name;
      }
      var serializedStyles = interpolation;
      if (serializedStyles.styles !== undefined) {
        var next2 = serializedStyles.next;
        if (next2 !== undefined) {
          while (next2 !== undefined) {
            cursor = {
              name: next2.name,
              styles: next2.styles,
              next: cursor
            };
            next2 = next2.next;
          }
        }
        var styles = serializedStyles.styles + ";";
        return styles;
      }
      return createStringFromObject(mergedProps, registered, interpolation);
    }
    case "function": {
      if (mergedProps !== undefined) {
        var previousCursor = cursor;
        var result = interpolation(mergedProps);
        cursor = previousCursor;
        return handleInterpolation(mergedProps, registered, result);
      } else {
        console.error(`Functions that are interpolated in css calls will be stringified.
` + `If you want to have a css call based on props, create a function that returns a css call like this
` + "let dynamicStyle = (props) => css`color: ${props.color}`\n" + `It can be called directly with props or interpolated in a styled call like this
` + "let SomeComponent = styled('div')`${dynamicStyle}`");
      }
      break;
    }
    case "string":
      {
        var matched = [];
        var replaced = interpolation.replace(animationRegex, function(_match, _p1, p2) {
          var fakeVarName = "animation" + matched.length;
          matched.push("const " + fakeVarName + " = keyframes`" + p2.replace(/^@keyframes animation-\w+/, "") + "`");
          return "${" + fakeVarName + "}";
        });
        if (matched.length) {
          console.error("`keyframes` output got interpolated into plain string, please wrap it with `css`.\n\nInstead of doing this:\n\n" + [].concat(matched, ["`" + replaced + "`"]).join(`
`) + `

You should wrap it with \`css\` like this:

css\`` + replaced + "`");
        }
      }
      break;
  }
  var asString = interpolation;
  if (registered == null) {
    return asString;
  }
  var cached = registered[asString];
  return cached !== undefined ? cached : asString;
}
function createStringFromObject(mergedProps, registered, obj) {
  var string = "";
  if (Array.isArray(obj)) {
    for (var i = 0;i < obj.length; i++) {
      string += handleInterpolation(mergedProps, registered, obj[i]) + ";";
    }
  } else {
    for (var key in obj) {
      var value = obj[key];
      if (typeof value !== "object") {
        var asString = value;
        if (registered != null && registered[asString] !== undefined) {
          string += key + "{" + registered[asString] + "}";
        } else if (isProcessableValue(asString)) {
          string += processStyleName(key) + ":" + processStyleValue(key, asString) + ";";
        }
      } else {
        if (key === "NO_COMPONENT_SELECTOR" && isDevelopment2) {
          throw new Error(noComponentSelectorMessage);
        }
        if (Array.isArray(value) && typeof value[0] === "string" && (registered == null || registered[value[0]] === undefined)) {
          for (var _i = 0;_i < value.length; _i++) {
            if (isProcessableValue(value[_i])) {
              string += processStyleName(key) + ":" + processStyleValue(key, value[_i]) + ";";
            }
          }
        } else {
          var interpolated = handleInterpolation(mergedProps, registered, value);
          switch (key) {
            case "animation":
            case "animationName": {
              string += processStyleName(key) + ":" + interpolated + ";";
              break;
            }
            default: {
              if (key === "undefined") {
                console.error(UNDEFINED_AS_OBJECT_KEY_ERROR);
              }
              string += key + "{" + interpolated + "}";
            }
          }
        }
      }
    }
  }
  return string;
}
var labelPattern = /label:\s*([^\s;{]+)\s*(;|$)/g;
var cursor;
function serializeStyles(args, registered, mergedProps) {
  if (args.length === 1 && typeof args[0] === "object" && args[0] !== null && args[0].styles !== undefined) {
    return args[0];
  }
  var stringMode = true;
  var styles = "";
  cursor = undefined;
  var strings = args[0];
  if (strings == null || strings.raw === undefined) {
    stringMode = false;
    styles += handleInterpolation(mergedProps, registered, strings);
  } else {
    var asTemplateStringsArr = strings;
    if (asTemplateStringsArr[0] === undefined) {
      console.error(ILLEGAL_ESCAPE_SEQUENCE_ERROR);
    }
    styles += asTemplateStringsArr[0];
  }
  for (var i = 1;i < args.length; i++) {
    styles += handleInterpolation(mergedProps, registered, args[i]);
    if (stringMode) {
      var templateStringsArr = strings;
      if (templateStringsArr[i] === undefined) {
        console.error(ILLEGAL_ESCAPE_SEQUENCE_ERROR);
      }
      styles += templateStringsArr[i];
    }
  }
  labelPattern.lastIndex = 0;
  var identifierName = "";
  var match2;
  while ((match2 = labelPattern.exec(styles)) !== null) {
    identifierName += "-" + match2[1];
  }
  var name = murmur2(styles) + identifierName;
  {
    var devStyles = {
      name,
      styles,
      next: cursor,
      toString: function toString() {
        return "You have tried to stringify object returned from `css` function. It isn't supposed to be used directly (e.g. as value of the `className` prop), but rather handed to emotion so it can handle it (e.g. as value of `css` prop).";
      }
    };
    return devStyles;
  }
}

// ../../node_modules/@emotion/utils/dist/emotion-utils.browser.esm.js
var isBrowser = true;
function getRegisteredStyles(registered, registeredStyles, classNames) {
  var rawClassName = "";
  classNames.split(" ").forEach(function(className) {
    if (registered[className] !== undefined) {
      registeredStyles.push(registered[className] + ";");
    } else if (className) {
      rawClassName += className + " ";
    }
  });
  return rawClassName;
}
var registerStyles = function registerStyles2(cache, serialized, isStringTag) {
  var className = cache.key + "-" + serialized.name;
  if ((isStringTag === false || isBrowser === false) && cache.registered[className] === undefined) {
    cache.registered[className] = serialized.styles;
  }
};
var insertStyles = function insertStyles2(cache, serialized, isStringTag) {
  registerStyles(cache, serialized, isStringTag);
  var className = cache.key + "-" + serialized.name;
  if (cache.inserted[serialized.name] === undefined) {
    var current = serialized;
    do {
      cache.insert(serialized === current ? "." + className : "", current, cache.sheet, true);
      current = current.next;
    } while (current !== undefined);
  }
};

// ../../node_modules/@emotion/css/create-instance/dist/emotion-css-create-instance.development.esm.js
function insertWithoutScoping(cache, serialized) {
  if (cache.inserted[serialized.name] === undefined) {
    return cache.insert("", serialized, cache.sheet, true);
  }
}
function merge(registered, css, className) {
  var registeredStyles = [];
  var rawClassName = getRegisteredStyles(registered, registeredStyles, className);
  if (registeredStyles.length < 2) {
    return className;
  }
  return rawClassName + css(registeredStyles);
}
var createEmotion = function createEmotion2(options) {
  var cache = createCache(options);
  cache.sheet.speedy = function(value) {
    if (this.ctr !== 0) {
      throw new Error("speedy must be changed before any rules are inserted");
    }
    this.isSpeedy = value;
  };
  cache.compat = true;
  var css = function css2() {
    for (var _len = arguments.length, args = new Array(_len), _key = 0;_key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    var serialized = serializeStyles(args, cache.registered, undefined);
    insertStyles(cache, serialized, false);
    return cache.key + "-" + serialized.name;
  };
  var keyframes = function keyframes2() {
    for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0;_key2 < _len2; _key2++) {
      args[_key2] = arguments[_key2];
    }
    var serialized = serializeStyles(args, cache.registered);
    var animation = "animation-" + serialized.name;
    insertWithoutScoping(cache, {
      name: serialized.name,
      styles: "@keyframes " + animation + "{" + serialized.styles + "}"
    });
    return animation;
  };
  var injectGlobal = function injectGlobal2() {
    for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0;_key3 < _len3; _key3++) {
      args[_key3] = arguments[_key3];
    }
    var serialized = serializeStyles(args, cache.registered);
    insertWithoutScoping(cache, serialized);
  };
  var cx = function cx2() {
    for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0;_key4 < _len4; _key4++) {
      args[_key4] = arguments[_key4];
    }
    return merge(cache.registered, css, classnames(args));
  };
  return {
    css,
    cx,
    injectGlobal,
    keyframes,
    hydrate: function hydrate(ids) {
      ids.forEach(function(key) {
        cache.inserted[key] = true;
      });
    },
    flush: function flush() {
      cache.registered = {};
      cache.inserted = {};
      cache.sheet.flush();
    },
    sheet: cache.sheet,
    cache,
    getRegisteredStyles: getRegisteredStyles.bind(null, cache.registered),
    merge: merge.bind(null, cache.registered, css)
  };
};
var classnames = function classnames2(args) {
  var cls = "";
  for (var i = 0;i < args.length; i++) {
    var arg = args[i];
    if (arg == null)
      continue;
    var toAdd = undefined;
    switch (typeof arg) {
      case "boolean":
        break;
      case "object": {
        if (Array.isArray(arg)) {
          toAdd = classnames2(arg);
        } else {
          toAdd = "";
          for (var k in arg) {
            if (arg[k] && k) {
              toAdd && (toAdd += " ");
              toAdd += k;
            }
          }
        }
        break;
      }
      default: {
        toAdd = arg;
      }
    }
    if (toAdd) {
      cls && (cls += " ");
      cls += toAdd;
    }
  }
  return cls;
};

// ../../node_modules/@emotion/css/dist/emotion-css.development.esm.js
var _createEmotion = createEmotion({
  key: "css"
});
var flush = _createEmotion.flush;
var hydrate = _createEmotion.hydrate;
var cx = _createEmotion.cx;
var merge2 = _createEmotion.merge;
var getRegisteredStyles2 = _createEmotion.getRegisteredStyles;
var injectGlobal = _createEmotion.injectGlobal;
var keyframes = _createEmotion.keyframes;
var css = _createEmotion.css;
var sheet = _createEmotion.sheet;
var cache = _createEmotion.cache;

// src/molecules/FeedSection/styles/FeedSection.styles.ts
var createFeedSectionStyles = (theme, config = {}) => {
  const sizeMap = {
    xs: { padding: "4px 8px", fontSize: theme.typography.fontSize.xs, gap: theme.spacing.xs, height: "24px", iconSize: "14px" },
    sm: { padding: "6px 12px", fontSize: theme.typography.fontSize.sm, gap: theme.spacing.xs, height: "32px", iconSize: "16px" },
    md: { padding: "8px 16px", fontSize: theme.typography.fontSize.base, gap: theme.spacing.sm, height: "40px", iconSize: "18px" },
    lg: { padding: "12px 20px", fontSize: theme.typography.fontSize.lg, gap: theme.spacing.sm, height: "48px", iconSize: "20px" },
    xl: { padding: "16px 24px", fontSize: theme.typography.fontSize.xl, gap: theme.spacing.md, height: "56px", iconSize: "24px" }
  };
  const variantColors = {
    default: {
      background: theme.colors.background.primary,
      border: theme.colors.border.light,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    primary: {
      background: theme.colors.brand[50],
      border: theme.colors.brand[200],
      hover: theme.colors.brand[100],
      focus: theme.colors.brand[200],
      selected: theme.colors.brand[100],
      selectedBorder: theme.colors.brand[600],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[600]
    },
    secondary: {
      background: theme.colors.background.secondary,
      border: theme.colors.border.light,
      hover: theme.colors.background.tertiary,
      focus: theme.colors.semantic.success + "20",
      selected: theme.colors.semantic.success + "10",
      selectedBorder: theme.colors.semantic.success,
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.semantic.success,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    outline: {
      background: "transparent",
      border: theme.colors.border.medium,
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.brand[500],
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    },
    ghost: {
      background: "transparent",
      border: "transparent",
      hover: theme.colors.background.secondary,
      focus: theme.colors.brand[100],
      selected: theme.colors.brand[50],
      selectedBorder: theme.colors.brand[500],
      text: theme.colors.text.primary,
      textSecondary: theme.colors.text.secondary,
      placeholder: theme.colors.text.secondary,
      icon: theme.colors.text.secondary,
      success: theme.colors.semantic.success,
      warning: theme.colors.semantic.warning,
      error: theme.colors.semantic.error,
      info: theme.colors.brand[500]
    }
  };
  const colors = variantColors[config.variant || "default"];
  const size = sizeMap[config.size || "md"];
  const layoutStyles = {
    grid: css`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: ${theme.spacing.md};
      align-items: start;
    `,
    list: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.md};
    `,
    masonry: css`
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      grid-auto-rows: max-content;
      gap: ${theme.spacing.md};
    `,
    carousel: css`
      display: flex;
      overflow-x: auto;
      gap: ${theme.spacing.md};
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      
      &::-webkit-scrollbar {
        height: 8px;
      }
      
      &::-webkit-scrollbar-track {
        background: ${colors.border};
        border-radius: ${theme.radius.sm};
      }
      
      &::-webkit-scrollbar-thumb {
        background: ${colors.icon};
        border-radius: ${theme.radius.sm};
      }
    `,
    timeline: css`
      display: flex;
      flex-direction: column;
      gap: ${theme.spacing.lg};
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        left: 20px;
        top: 0;
        bottom: 0;
        width: 2px;
        background: ${colors.border};
      }
    `
  };
  return css`
    .feed-section {
      display: flex;
      flex-direction: column;
      width: 100%;
      position: relative;
      background: ${colors.background};
      border: 1px solid ${colors.border};
      border-radius: ${theme.radius.md};
      transition: all 0.2s ease;
      
      ${config.bordered ? css`
        border: 1px solid ${colors.border};
      ` : ""}
      
      ${config.disabled ? css`
        opacity: 0.5;
        pointer-events: none;
      ` : ""}
      
      &:hover {
        border-color: ${colors.hover};
      }
      
      &:focus-within {
        border-color: ${theme.colors.brand[500]};
        box-shadow: 0 0 0 2px ${colors.focus};
      }
      
      ${config.layout ? layoutStyles[config.layout] : ""}
      
      .feed-section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-bottom: 1px solid ${colors.border};
        
        .feed-section-title {
          font-size: ${size.fontSize};
          font-weight: ${theme.typography.fontWeight.semibold};
          color: ${colors.text};
          margin: 0;
        }
        
        .feed-section-actions {
          display: flex;
          gap: ${theme.spacing.sm};
          
          .feed-section-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
          }
        }
      }
      
      .feed-section-content {
        display: flex;
        flex: 1;
        position: relative;
        min-height: 200px;
        
        .feed-section-posts {
          display: flex;
          flex-direction: column;
          gap: ${theme.spacing.md};
          padding: ${theme.spacing.md};
          
          .feed-section-post {
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.md};
            padding: ${theme.spacing.md};
            transition: all 0.2s ease;
            cursor: pointer;
            
            &:hover {
              background: ${colors.hover};
              border-color: ${colors.focus};
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }
            
            &.selected {
              background: ${colors.selected};
              border-color: ${colors.selectedBorder};
            }
            
            .feed-section-post-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              margin-bottom: ${theme.spacing.sm};
              
              .feed-section-post-author {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                
                .feed-section-post-avatar {
                  width: 40px;
                  height: 40px;
                  border-radius: 50%;
                  overflow: hidden;
                  
                  .feed-section-post-avatar-image {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                  }
                  
                  .feed-section-post-avatar-placeholder {
                    width: 100%;
                    height: 100%;
                    background: ${colors.border};
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: ${theme.typography.fontSize.lg};
                    color: ${colors.textSecondary};
                  }
                }
                
                .feed-section-post-author-info {
                  display: flex;
                  flex-direction: column;
                  gap: ${theme.spacing.xs};
                  
                  .feed-section-post-author-name {
                    font-size: ${theme.typography.fontSize.sm};
                    font-weight: ${theme.typography.fontWeight.semibold};
                    color: ${colors.text};
                    margin: 0;
                    display: flex;
                    align-items: center;
                    gap: ${theme.spacing.xs};
                  }
                  
                  .feed-section-post-author-username {
                    font-size: ${theme.typography.fontSize.xs};
                    color: ${colors.textSecondary};
                    margin: 0;
                  }
                  
                  .feed-section-post-verification-badge {
                    width: 14px;
                    height: 14px;
                    background: ${colors.info};
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 8px;
                    color: ${theme.colors.text.inverse};
                  }
                }
              }
              
              .feed-section-post-timestamp {
                font-size: ${theme.typography.fontSize.xs};
                color: ${colors.textSecondary};
                white-space: nowrap;
              }
            }
            
            .feed-section-post-content {
              margin-bottom: ${theme.spacing.sm};
              
              .feed-section-post-text {
                font-size: ${theme.typography.fontSize.base};
                color: ${colors.text};
                line-height: 1.5;
                margin: 0 0 ${theme.spacing.sm} 0;
                word-wrap: break-word;
              }
              
              .feed-section-post-images {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: ${theme.spacing.sm};
                margin-bottom: ${theme.spacing.sm};
                
                .feed-section-post-image {
                  width: 100%;
                  border-radius: ${theme.radius.md};
                  overflow: hidden;
                  cursor: pointer;
                  transition: transform 0.2s ease;
                  
                  &:hover {
                    transform: scale(1.05);
                  }
                  
                  img {
                    width: 100%;
                    height: auto;
                    object-fit: cover;
                  }
                }
              }
              
              .feed-section-post-videos {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: ${theme.spacing.sm};
                margin-bottom: ${theme.spacing.sm};
                
                .feed-section-post-video {
                  width: 100%;
                  border-radius: ${theme.radius.md};
                  overflow: hidden;
                  cursor: pointer;
                  transition: transform 0.2s ease;
                  
                  &:hover {
                    transform: scale(1.05);
                  }
                  
                  video {
                    width: 100%;
                    height: auto;
                    object-fit: cover;
                  }
                }
              }
              
              .feed-section-post-links {
                display: flex;
                flex-direction: column;
                gap: ${theme.spacing.sm};
                margin-bottom: ${theme.spacing.sm};
                
                .feed-section-post-link {
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.sm};
                  padding: ${theme.spacing.sm};
                  background: ${colors.hover};
                  border: 1px solid ${colors.border};
                  border-radius: ${theme.radius.md};
                  text-decoration: none;
                  color: ${colors.text};
                  transition: all 0.2s ease;
                  
                  &:hover {
                    background: ${colors.focus};
                    border-color: ${colors.info};
                  }
                  
                  .feed-section-post-link-thumbnail {
                    width: 60px;
                    height: 60px;
                    border-radius: ${theme.radius.sm};
                    object-fit: cover;
                  }
                  
                  .feed-section-post-link-info {
                    flex: 1;
                    
                    .feed-section-post-link-title {
                      font-size: ${theme.typography.fontSize.sm};
                      font-weight: ${theme.typography.fontWeight.semibold};
                      color: ${colors.text};
                      margin: 0 0 ${theme.spacing.xs} 0;
                    }
                    
                    .feed-section-post-link-description {
                      font-size: ${theme.typography.fontSize.xs};
                      color: ${colors.textSecondary};
                      margin: 0;
                      display: -webkit-box;
                      -webkit-line-clamp: 2;
                      -webkit-box-orient: vertical;
                      overflow: hidden;
                    }
                  }
                }
              }
            }
            
            .feed-section-post-footer {
              display: flex;
              align-items: center;
              justify-content: space-between;
              margin-top: ${theme.spacing.sm};
              
              .feed-section-post-stats {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.md};
                
                .feed-section-post-stat {
                  display: flex;
                  align-items: center;
                  gap: ${theme.spacing.xs};
                  font-size: ${theme.typography.fontSize.xs};
                  color: ${colors.textSecondary};
                  cursor: pointer;
                  transition: color 0.2s ease;
                  
                  &:hover {
                    color: ${colors.text};
                  }
                  
                  &.liked {
                    color: ${colors.success};
                  }
                  
                  &.bookmarked {
                    color: ${colors.warning};
                  }
                }
              }
              
              .feed-section-post-categories {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                
                .feed-section-post-category {
                  padding: ${theme.spacing.xs} ${theme.spacing.sm};
                  background: ${colors.info};
                  color: ${theme.colors.text.inverse};
                  border-radius: ${theme.radius.sm};
                  font-size: ${theme.typography.fontSize.xs};
                  font-weight: ${theme.typography.fontWeight.semibold};
                  text-transform: uppercase;
                }
              }
              
              .feed-section-post-tags {
                display: flex;
                align-items: center;
                gap: ${theme.spacing.sm};
                flex-wrap: wrap;
                
                .feed-section-post-tag {
                  padding: ${theme.spacing.xs} ${theme.spacing.sm};
                  background: ${colors.border};
                  color: ${colors.textSecondary};
                  border-radius: ${theme.radius.sm};
                  font-size: ${theme.typography.fontSize.xs};
                }
              }
            }
          }
        }
      }
      
      .feed-section-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: ${size.padding};
        border-top: 1px solid ${colors.border};
        
        .feed-section-pagination {
          display: flex;
          align-items: center;
          gap: ${theme.spacing.sm};
          
          .feed-section-pagination-button {
            display: flex;
            align-items: center;
            justify-content: center;
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            background: ${colors.background};
            border: 1px solid ${colors.border};
            border-radius: ${theme.radius.sm};
            font-size: ${theme.typography.fontSize.sm};
            color: ${colors.text};
            cursor: pointer;
            transition: all 0.2s ease;
            
            &:hover:not(:disabled) {
              background: ${colors.hover};
            }
            
            &:disabled {
              opacity: 0.5;
              cursor: not-allowed;
            }
            
            &.active {
              background: ${colors.info};
              color: ${theme.colors.text.inverse};
              border-color: ${colors.info};
            }
          }
        }
        
        .feed-section-load-more {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${theme.spacing.md};
          background: ${colors.info};
          color: ${theme.colors.text.inverse};
          border: none;
          border-radius: ${theme.radius.sm};
          font-size: ${theme.typography.fontSize.sm};
          cursor: pointer;
          transition: all 0.2s ease;
          
          &:hover:not(:disabled) {
            background: ${colors.hover};
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
          }
        }
      }
    }
    
    .feed-section-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
    }
    
    .feed-section-error {
      margin-top: ${theme.spacing.xs};
      font-size: ${theme.typography.fontSize.sm};
      color: ${colors.error};
      line-height: 1.4;
    }
    
    .feed-section-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${theme.spacing.lg};
      color: ${colors.textSecondary};
      font-size: ${theme.typography.fontSize.sm};
      text-align: center;
      
      .feed-section-empty-icon {
        font-size: ${theme.typography.fontSize.xl};
        margin-bottom: ${theme.spacing.sm};
        opacity: 0.5;
      }
      
      .feed-section-empty-text {
        margin-bottom: ${theme.spacing.sm};
      }
    }
  `;
};
var createResponsiveStyles = (theme) => css`
  @media (max-width: ${theme.breakpoints.sm}) {
    .feed-section {
      .feed-section-header {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
        
        .feed-section-title {
          font-size: ${theme.typography.fontSize.base};
        }
      }
      
      .feed-section-content {
        min-height: 150px;
        
        .feed-section-posts {
          gap: ${theme.spacing.sm};
          padding: ${theme.spacing.sm};
          
          .feed-section-post {
            padding: ${theme.spacing.sm};
            
            .feed-section-post-header {
              .feed-section-post-author {
                .feed-section-post-avatar {
                  width: 32px;
                  height: 32px;
                }
              }
            }
            
            .feed-section-post-content {
              .feed-section-post-images {
                grid-template-columns: 1fr;
              }
              
              .feed-section-post-videos {
                grid-template-columns: 1fr;
              }
            }
          }
        }
      }
      
      .feed-section-footer {
        padding: ${theme.spacing.sm};
        flex-direction: column;
        gap: ${theme.spacing.sm};
      }
    }
  }
  
  @media (max-width: ${theme.breakpoints.xs}) {
    .feed-section {
      .feed-section-content {
        .feed-section-posts {
          .feed-section-post {
            .feed-section-post-header {
              flex-direction: column;
              align-items: flex-start;
              gap: ${theme.spacing.xs};
            }
            
            .feed-section-post-footer {
              flex-direction: column;
              align-items: flex-start;
              gap: ${theme.spacing.sm};
            }
          }
        }
      }
    }
  }
`;
var createFeedSectionAnimations = () => css`
  @keyframes feed-section-fade-in {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes feed-section-slide-in {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes feed-section-highlight {
    0%, 100% {
      background-color: transparent;
    }
    50% {
      background-color: rgba(59, 130, 246, 0.1);
    }
  }
  
  @keyframes feed-section-loading-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  
  @keyframes feed-section-pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }
`;

// src/atoms/Button/Button.tsx
var React = __toESM(require_react(), 1);

// src/atoms/Button/styles/Button.styles.ts
var getTransition = (theme, properties, duration, easing) => {
  const durationValue = duration || theme.animation.duration.fast;
  const easingValue = easing || theme.animation.easing.ease;
  return `${properties} ${durationValue} ${easingValue}`;
};
var getFocusStyles = (theme, color) => css`
    outline: 2px solid ${color};
    outline-offset: 2px;
`;
var getButtonVariantStyles = (variant, theme) => {
  const variantStyles = {
    primary: css`
            background-color: ${theme.colors.brand[500]};
            color: ${theme.colors.text.inverse};
        `,
    secondary: css`
            background-color: ${theme.colors.background.secondary};
            color: ${theme.colors.text.primary};
        `,
    success: css`
            background-color: ${theme.colors.semantic.success};
            color: ${theme.colors.text.inverse};
        `,
    warning: css`
            background-color: ${theme.colors.semantic.warning};
            color: ${theme.colors.text.inverse};
        `,
    danger: css`
            background-color: ${theme.colors.semantic.error};
            color: ${theme.colors.text.inverse};
        `,
    info: css`
            background-color: ${theme.colors.semantic.info};
            color: ${theme.colors.text.inverse};
        `,
    light: css`
            background-color: ${theme.colors.background.tertiary};
            color: ${theme.colors.text.primary};
        `,
    dark: css`
            background-color: ${theme.colors.text.primary};
            color: ${theme.colors.text.inverse};
        `
  };
  return variantStyles[variant] || variantStyles.primary;
};
var getSizeStyles = (size, theme) => {
  const sizeStyles = {
    xs: css`
            padding: ${theme.spacing.xs} ${theme.spacing.sm};
            font-size: ${theme.typography.fontSize.xs};
        `,
    sm: css`
            padding: ${theme.spacing.sm} ${theme.spacing.md};
            font-size: ${theme.typography.fontSize.sm};
        `,
    md: css`
            padding: ${theme.spacing.md} ${theme.spacing.lg};
            font-size: ${theme.typography.fontSize.base};
        `,
    lg: css`
            padding: ${theme.spacing.lg} ${theme.spacing.xl};
            font-size: ${theme.typography.fontSize.lg};
        `,
    xl: css`
            padding: ${theme.spacing.xl} ${theme.spacing["3xl"]};
            font-size: ${theme.typography.fontSize.xl};
        `
  };
  return sizeStyles[size] || sizeStyles.md;
};
var createButtonStyles = (theme, variant = "primary", size = "md", options) => {
  const baseStyles = css`
        box-sizing: border-box;
        border: none;
        cursor: pointer;
        font-family: inherit;
        ${getTransition(theme, "all", "fast", "ease")};
        outline: none;
        border-radius: ${theme.radius.md};
        
        ${options?.disabled && css`
            opacity: 0.6;
            cursor: not-allowed;
        `}
        
        &:focus:not(:disabled) {
            ${getFocusStyles(theme, theme.colors.brand[500])}
        }
        
        ${getButtonVariantStyles(variant, theme)}
        ${getSizeStyles(size, theme)}
        
        ${options?.fullWidth && css`
            width: 100%;
        `}
        
        ${options?.rounded && css`
            border-radius: 9999px;
        `}
        
        ${options?.outlined && css`
            background: transparent;
            border: ${theme.border.sm} solid ${theme.colors.brand[500]};
            color: ${theme.colors.brand[500]};
        `}
        
        ${options?.gradient && css`
            background: linear-gradient(45deg, ${theme.colors.brand[500]}, ${theme.colors.brand[600]});
            color: ${theme.colors.text.inverse};
            border: none;
        `}
        
        &:hover:not(:disabled) {
            transform: translateY(-1px);
            box-shadow: ${theme.shadows.sm};
        }
        
        &:active:not(:disabled) {
            transform: translateY(0);
        }
    `;
  return baseStyles;
};
var getButtonAnimationStyles = (animation, theme) => {
  const animationStyles = {
    none: "",
    scale: css`
            &:hover:not(:disabled) {
                transform: scale(1.05);
            }
            &:active:not(:disabled) {
                transform: scale(0.95);
            }
        `,
    slide: css`
            &:hover:not(:disabled) {
                transform: translateY(-2px);
            }
            &:active:not(:disabled) {
                transform: translateY(0);
            }
        `,
    fade: css`
            &:hover:not(:disabled) {
                opacity: 0.8;
            }
            &:active:not(:disabled) {
                opacity: 0.6;
            }
        `,
    bounce: css`
            &:hover:not(:disabled) {
                animation: bounce 0.6s ease-in-out;
            }
            @keyframes bounce {
                0%, 20%, 53%, 80%, 100% {
                    transform: translateY(0);
                }
                40%, 43% {
                    transform: translateY(-8px);
                }
                70% {
                    transform: translateY(-4px);
                }
                90% {
                    transform: translateY(-2px);
                }
            }
        `
  };
  return animationStyles[animation] || animationStyles.none;
};
var getButtonShapeStyles = (shape, theme) => {
  const shapeStyles = {
    default: css`
            border-radius: ${theme.radius.md};
        `,
    pill: css`
            border-radius: 9999px;
        `,
    square: css`
            border-radius: 0;
        `,
    rounded: css`
            border-radius: ${theme.radius.lg};
        `
  };
  return shapeStyles[shape] || shapeStyles.default;
};
var getButtonElevationStyles = (elevation, theme) => {
  const elevationStyles = {
    none: "",
    sm: css`box-shadow: ${theme.shadows.sm};`,
    md: css`box-shadow: ${theme.shadows.md};`,
    lg: css`box-shadow: ${theme.shadows.lg};`
  };
  return elevationStyles[elevation] || elevationStyles.none;
};
var getLoadingSpinnerStyles = (theme) => css`
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid ${theme.colors.text.inverse};
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
var createInteractiveButtonStyles = (theme, variant = "primary", size = "md", options = {}) => {
  const baseStyles = createButtonStyles(theme, variant, size, options);
  const animationStyles = options.animation ? getButtonAnimationStyles(options.animation, theme) : "";
  const shapeStyles = options.shape ? getButtonShapeStyles(options.shape, theme) : "";
  const elevationStyles = options.elevation ? getButtonElevationStyles(options.elevation, theme) : "";
  const activeStyles = options.active ? css`
        transform: scale(0.98);
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
    ` : "";
  return css`
        ${baseStyles}
        ${animationStyles}
        ${shapeStyles}
        ${elevationStyles}
        ${activeStyles}
        
        ${options.loading && css`
            pointer-events: none;
            opacity: 0.7;
            
            .button-loading-spinner {
                ${getLoadingSpinnerStyles(theme)}
                margin-right: 8px;
            }
        `}
    `;
};

// src/atoms/Button/Button.tsx
var jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);

class Button extends React.PureComponent {
  static defaultProps = {
    variant: "primary",
    size: "md",
    fullWidth: false,
    rounded: false,
    outlined: false,
    gradient: false,
    loading: false,
    disabled: false,
    type: "button",
    className: "",
    testId: "button",
    animation: "none",
    shape: "default",
    elevation: "none",
    showSpinner: true,
    active: false
  };
  constructor(props) {
    super(props);
    this.state = {
      isInternalLoading: false,
      error: null
    };
  }
  validateProps = (props) => {
    const { variant, size, type } = props;
    const validVariants = ["primary", "secondary", "success", "warning", "danger", "info", "light", "dark"];
    const validSizes = ["xs", "sm", "md", "lg", "xl"];
    const validTypes = ["button", "submit", "reset"];
    return validVariants.includes(variant || "primary") && validSizes.includes(size || "md") && validTypes.includes(type || "button");
  };
  validateTheme = () => {
    if (!this.props.theme) {
      throw new Error("Button component requires a theme prop");
    }
  };
  getTheme = () => {
    this.validateTheme();
    return this.props.theme;
  };
  handleClick = (event) => {
    const { disabled, loading, onClick } = this.props;
    if (disabled || loading) {
      event.preventDefault();
      return;
    }
    try {
      onClick?.(event);
    } catch (error) {
      console.error("Error occurred during click event:", error);
    }
  };
  handleFocus = (event) => {
    const { onFocus } = this.props;
    onFocus?.(event);
  };
  handleBlur = (event) => {
    const { onBlur } = this.props;
    onBlur?.(event);
  };
  handleMouseEnter = (event) => {
    const { onMouseEnter } = this.props;
    onMouseEnter?.(event);
  };
  handleMouseLeave = (event) => {
    const { onMouseLeave } = this.props;
    onMouseLeave?.(event);
  };
  handleKeyDown = (event) => {
    const { onKeyDown } = this.props;
    onKeyDown?.(event);
  };
  handleSubmit = (event) => {
    const { onSubmit } = this.props;
    onSubmit?.(event);
  };
  render() {
    const {
      variant = "primary",
      size = "md",
      fullWidth = false,
      rounded = false,
      outlined = false,
      gradient = false,
      loading = false,
      disabled = false,
      className = "",
      testId = "button",
      type = "button",
      href,
      target,
      rel,
      onClick,
      onSubmit,
      onFocus,
      onBlur,
      onMouseEnter,
      onMouseLeave,
      onKeyDown,
      children,
      ariaLabel,
      ariaDescribedBy,
      pressed = false,
      autoFocus = false,
      form,
      formAction,
      formMethod,
      formNoValidate = false,
      formTarget,
      animation = "none",
      shape = "default",
      elevation = "none",
      showSpinner = true,
      loadingText,
      iconPosition = "left",
      active = false,
      styleConfig,
      theme,
      ...rest
    } = this.props;
    if (!this.validateProps({ variant, size, type })) {
      console.warn("Button: Invalid props provided", { variant, size, type });
    }
    const buttonTheme = this.getTheme();
    const interactiveOptions = {
      fullWidth,
      rounded,
      outlined,
      gradient,
      loading,
      disabled,
      animation,
      shape,
      elevation,
      active
    };
    const buttonStyles = createInteractiveButtonStyles(buttonTheme, variant, size, interactiveOptions);
    const combinedClassName = [
      buttonStyles,
      className
    ].filter(Boolean).join(" ");
    const accessibilityProps = {
      "aria-label": ariaLabel,
      "aria-describedby": ariaDescribedBy,
      "aria-pressed": pressed,
      "aria-disabled": disabled,
      "auto-focus": autoFocus
    };
    const isLink = !!href;
    const ElementType = isLink ? "a" : "button";
    const renderContent = () => {
      if (loading && showSpinner) {
        return /* @__PURE__ */ jsx_dev_runtime.jsxDEV(jsx_dev_runtime.Fragment, {
          children: [
            /* @__PURE__ */ jsx_dev_runtime.jsxDEV("span", {
              className: "button-loading-spinner"
            }, undefined, false, undefined, this),
            loadingText || children
          ]
        }, undefined, true, undefined, this);
      }
      return children;
    };
    const buttonProps = {
      type,
      disabled,
      form,
      formAction,
      formMethod,
      formNoValidate,
      formTarget
    };
    const anchorProps = {
      href,
      target,
      rel: rel || (target === "_blank" ? "noopener noreferrer" : undefined)
    };
    const commonProps = {
      className: combinedClassName,
      "data-testid": testId,
      onClick: this.handleClick,
      onFocus: this.handleFocus,
      onBlur: this.handleBlur,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      onKeyDown: this.handleKeyDown,
      ...accessibilityProps,
      ...isLink ? {} : buttonProps,
      ...isLink ? anchorProps : {},
      ...rest
    };
    return /* @__PURE__ */ jsx_dev_runtime.jsxDEV(ElementType, {
      ...commonProps,
      children: renderContent()
    }, undefined, false, undefined, this);
  }
}
var Button_default = Button;
// src/atoms/Text/Text.tsx
var import_react = __toESM(require_react(), 1);
var jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);

class Text extends import_react.PureComponent {
  static displayName = "Text";
  static defaultProps = {
    variant: "body1",
    as: "p",
    className: "",
    testId: "text-component"
  };
  getInitialState() {
    return {
      isHovered: false,
      isFocused: false
    };
  }
  componentDidMount() {
    this.validateProps();
  }
  validateProps() {
    const { theme } = this.props;
    if (!theme) {
      throw new Error("Text component requires a theme prop for enterprise consistency");
    }
  }
  handleMouseEnter = () => {
    this.setState({ isHovered: true });
  };
  handleMouseLeave = () => {
    this.setState({ isHovered: false });
  };
  handleFocus = () => {
    this.setState({ isFocused: true });
  };
  handleBlur = () => {
    this.setState({ isFocused: false });
  };
  getVariantStyles = () => {
    const { theme, variant } = this.props;
    if (!theme) {
      return css`font-size: 16px; line-height: 1.5; font-weight: 400;`;
    }
    const variants = {
      h1: css`font-size: ${theme.typography?.fontSize?.["2xl"] || "2rem"}; line-height: ${theme.typography?.lineHeight?.tight || "1.25"}; font-weight: ${theme.typography?.fontWeight?.bold || "700"};`,
      h2: css`font-size: ${theme.typography?.fontSize?.xl || "1.5rem"}; line-height: ${theme.typography?.lineHeight?.tight || "1.25"}; font-weight: ${theme.typography?.fontWeight?.semibold || "600"};`,
      h3: css`font-size: ${theme.typography?.fontSize?.lg || "1.125rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.semibold || "600"};`,
      h4: css`font-size: ${theme.typography?.fontSize?.base || "1rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.medium || "500"};`,
      h5: css`font-size: ${theme.typography?.fontSize?.sm || "0.875rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.medium || "500"};`,
      h6: css`font-size: ${theme.typography?.fontSize?.sm || "0.875rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.bold || "700"};`,
      body1: css`font-size: ${theme.typography?.fontSize?.base || "1rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.normal || "400"};`,
      body2: css`font-size: ${theme.typography?.fontSize?.sm || "0.875rem"}; line-height: ${theme.typography?.lineHeight?.relaxed || "1.625"}; font-weight: ${theme.typography?.fontWeight?.normal || "400"};`,
      caption: css`font-size: ${theme.typography?.fontSize?.xs || "0.75rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.normal || "400"};`,
      overline: css`font-size: ${theme.typography?.fontSize?.xs || "0.75rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.medium || "500"}; text-transform: uppercase; letter-spacing: 0.1em;`,
      small: css`font-size: ${theme.typography?.fontSize?.sm || "0.875rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.normal || "400"};`,
      xs: css`font-size: ${theme.typography?.fontSize?.xs || "0.75rem"}; line-height: ${theme.typography?.lineHeight?.normal || "1.5"}; font-weight: ${theme.typography?.fontWeight?.normal || "400"};`
    };
    return variants[variant] || variants.body1;
  };
  getColorStyles = () => {
    const { theme, color } = this.props;
    if (!color || !theme)
      return "";
    if (color.includes(".")) {
      const [category, shade] = color.split(".");
      const colorValue = theme.colors?.[category]?.[shade];
      return colorValue ? css`color: ${colorValue};` : "";
    }
    return css`color: ${color};`;
  };
  getInteractiveStyles = () => {
    const { theme } = this.props;
    const { isHovered, isFocused } = this.state;
    if (!theme) {
      return css`
        &:hover {
          opacity: ${isHovered ? 0.8 : 1};
        }
      `;
    }
    return css`
      &:hover {
        opacity: ${isHovered ? 0.8 : 1};
      }
      
      &:focus {
        outline: 2px solid ${theme?.colors?.brand?.["500"] || theme?.colors?.text?.primary || "#000"};
        outline-offset: 2px;
      }
    `;
  };
  getResponsiveStyles = () => {
    const { theme } = this.props;
    if (!theme?.breakpoints?.sm) {
      return css`
        @media (max-width: 640px) {
          font-size: 0.9em;
        }
      `;
    }
    return css`
      @media (max-width: ${theme.breakpoints.sm}) {
        font-size: 0.9em;
      }
    `;
  };
  render() {
    const {
      children,
      variant = "body1",
      size,
      weight,
      color,
      lineHeight,
      letterSpacing,
      textAlign,
      textTransform,
      textDecoration,
      truncate,
      lineClamp,
      as = "p",
      className,
      testId,
      id,
      onClick,
      theme
    } = this.props;
    const textStyles = css`
      margin: 0;
      box-sizing: border-box;
      color: ${theme?.colors?.text?.primary || "#000"};
      font-family: ${theme?.typography?.fontFamily?.sans?.join(", ") || "system-ui, sans-serif"};
      ${this.getVariantStyles()}
      ${size ? css`font-size: ${size};` : ""}
      ${weight ? css`font-weight: ${weight};` : ""}
      ${this.getColorStyles()}
      ${textAlign ? css`text-align: ${textAlign};` : ""}
      ${textTransform ? css`text-transform: ${textTransform};` : ""}
      ${textDecoration ? css`text-decoration: ${textDecoration};` : ""}
      ${truncate ? css`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;` : ""}
      ${lineClamp ? css`display: -webkit-box; -webkit-line-clamp: ${lineClamp}; -webkit-box-orient: vertical; overflow: hidden;` : ""}
      ${lineHeight ? css`line-height: ${lineHeight};` : ""}
      ${letterSpacing ? css`letter-spacing: ${letterSpacing};` : ""}
      ${this.getInteractiveStyles()}
      ${this.getResponsiveStyles()}
    `;
    const Component = as;
    return /* @__PURE__ */ jsx_dev_runtime2.jsxDEV(Component, {
      className: cx(textStyles, className),
      "data-testid": testId,
      id,
      onClick,
      onMouseEnter: this.handleMouseEnter,
      onMouseLeave: this.handleMouseLeave,
      onFocus: this.handleFocus,
      onBlur: this.handleBlur,
      children
    }, undefined, false, undefined, this);
  }
}
var Text_default = Text;
// src/components/base/BaseClassComponent.tsx
var import_react2 = __toESM(require_react(), 1);
var jsx_dev_runtime3 = __toESM(require_jsx_dev_runtime(), 1);

class BaseClassComponent extends import_react2.Component {
  constructor(props) {
    super(props);
    this.state = {
      mounted: false,
      ...this.getInitialState()
    };
  }
  componentDidMount() {
    this.setState({ mounted: true });
    this.onMount();
  }
  componentWillUnmount() {
    this.setState({ mounted: false });
    this.onUnmount();
  }
  getInitialState() {
    return {};
  }
  onMount() {}
  onUnmount() {}
  safeSetState(state, callback) {
    if (this.state.mounted) {
      this.setState(state, callback);
    }
  }
  render() {
    return this.renderContent();
  }
}

// src/atoms/Container/ContainerInline.styles.ts
var createContainerInlineStyles = (theme, verticalAlign, horizontalAlign, padding, size, margin, overflow, borderRadius, variant, boxShadow, backgroundColor) => css`
  display: flex;
  flex-direction: column;
  align-items: ${verticalAlign === "center" ? "center" : verticalAlign === "start" ? "flex-start" : verticalAlign === "end" ? "flex-end" : "stretch"};
  justify-content: ${horizontalAlign === "center" ? "center" : horizontalAlign === "start" ? "flex-start" : horizontalAlign === "end" ? "flex-end" : "stretch"};
  gap: ${padding === "xs" ? theme.spacing.xs : padding === "sm" ? theme.spacing.sm : padding === "md" ? theme.spacing.md : padding === "lg" ? theme.spacing.lg : padding === "xl" ? theme.spacing.xl : theme.spacing.md};
  width: ${size === "sm" ? "300px" : size === "md" ? "500px" : size === "lg" ? "700px" : size === "xl" ? "900px" : "500px"};
  height: ${size === "sm" ? "200px" : size === "md" ? "300px" : size === "lg" ? "400px" : size === "xl" ? "500px" : "300px"};
  margin: ${margin === "none" ? "0" : margin === "sm" ? theme.spacing.sm : margin === "md" ? theme.spacing.md : margin === "lg" ? theme.spacing.lg : margin === "xl" ? theme.spacing.xl : theme.spacing.md};
  padding: ${padding === "xs" ? theme.spacing.xs : padding === "sm" ? theme.spacing.sm : padding === "md" ? theme.spacing.md : padding === "lg" ? theme.spacing.lg : padding === "xl" ? theme.spacing.xl : theme.spacing.md};
  overflow: ${overflow === "hidden" ? "hidden" : overflow === "scroll" ? "auto" : "visible"};
  border-radius: ${borderRadius || "0"};
  border: ${variant === "outlined" ? `1px solid ${theme.colors.border.light}` : "none"};
  box-shadow: ${boxShadow || "none"};
  background-color: ${backgroundColor || "transparent"};
  transition: all 0.2s ease;
`;

// src/atoms/Container/Container.tsx
var jsx_dev_runtime4 = __toESM(require_jsx_dev_runtime(), 1);

class Container extends BaseClassComponent {
  static displayName = "Container";
  static defaultProps = {
    className: "",
    variant: "default",
    size: "md",
    padding: "md",
    margin: "none",
    verticalAlign: "center",
    horizontalAlign: "stretch",
    overflow: "visible"
  };
  getInitialState() {
    return {};
  }
  renderContent() {
    const {
      children,
      className = "",
      id,
      testId,
      onClick,
      variant = "default",
      size = "md",
      padding = "md",
      margin = "none",
      maxWidth,
      minWidth,
      fullHeight,
      verticalAlign = "center",
      horizontalAlign = "stretch",
      overflow = "visible",
      backgroundColor,
      borderRadius,
      boxShadow,
      containerClassName,
      theme
    } = this.props;
    const currentTheme = theme || {};
    const containerStyles = createContainerInlineStyles(currentTheme, verticalAlign, horizontalAlign, padding, size, margin, overflow, borderRadius, variant, boxShadow, backgroundColor);
    return /* @__PURE__ */ jsx_dev_runtime4.jsxDEV("div", {
      className: cx(containerStyles, className, containerClassName || ""),
      id: id?.toString(),
      "data-testid": testId,
      onClick,
      children
    }, undefined, false, undefined, this);
  }
}
var Container_default = Container;
// src/molecules/FeedSection/FeedSection.tsx
var jsx_dev_runtime5 = __toESM(require_jsx_dev_runtime(), 1);

class FeedSection extends React2.PureComponent {
  static defaultProps = {
    variant: "default",
    size: "md",
    layout: "list",
    bordered: false,
    disabled: false,
    readonly: false,
    loading: false,
    loadingMessage: "Loading feed...",
    showSortOptions: true,
    showFilterOptions: true,
    showPagination: true,
    showLoadMore: false,
    showActions: true,
    showTimestamps: true,
    showAvatars: true,
    showVerificationBadges: true,
    showLikeCounts: true,
    showCommentCounts: true,
    showShareCounts: true,
    showViewCounts: true,
    showCategories: true,
    showTags: true,
    emptyMessage: "No posts in feed",
    maxPosts: 50,
    postsPerPage: 10,
    ariaLive: "polite"
  };
  feedSectionRef = React2.createRef();
  constructor(props) {
    super(props);
    this.state = {
      isMounted: false,
      posts: props.posts || props.defaultValue || [],
      loading: false,
      currentSort: props.sortOptions?.find((option) => option.active),
      currentFilters: props.filterOptions?.filter((option) => option.active) || [],
      currentPage: props.pagination?.currentPage || 1,
      error: undefined
    };
  }
  componentDidMount() {
    this.setState({ isMounted: true });
    document.addEventListener("keydown", this.handleDocumentKeydown);
  }
  componentDidUpdate(prevProps) {
    const { posts, sortOptions, filterOptions, pagination } = this.props;
    const { posts: statePosts } = this.state;
    if (prevProps.posts !== posts) {
      this.setState({ posts: posts || [] });
    }
    if (prevProps.sortOptions !== sortOptions) {
      this.setState({
        currentSort: sortOptions?.find((option) => option.active)
      });
    }
    if (prevProps.filterOptions !== filterOptions) {
      this.setState({
        currentFilters: filterOptions?.filter((option) => option.active) || []
      });
    }
    if (prevProps.pagination !== pagination) {
      this.setState({
        currentPage: pagination?.currentPage || 1
      });
    }
  }
  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleDocumentKeydown);
  }
  handleDocumentKeydown = (e) => {
    const { disabled, readonly } = this.props;
    if (disabled || readonly)
      return;
    if (e.key === "Escape") {
      this.clearSelection();
    }
  };
  handlePostClick = (post) => {
    const { disabled, readonly, onPostClick } = this.props;
    if (disabled || readonly)
      return;
    onPostClick?.(post);
  };
  handlePostLike = (post) => {
    const { disabled, readonly, onPostLike } = this.props;
    if (disabled || readonly)
      return;
    onPostLike?.(post);
  };
  handlePostComment = (post) => {
    const { disabled, readonly, onPostComment } = this.props;
    if (disabled || readonly)
      return;
    onPostComment?.(post);
  };
  handlePostShare = (post) => {
    const { disabled, readonly, onPostShare } = this.props;
    if (disabled || readonly)
      return;
    onPostShare?.(post);
  };
  handlePostBookmark = (post) => {
    const { disabled, readonly, onPostBookmark } = this.props;
    if (disabled || readonly)
      return;
    onPostBookmark?.(post);
  };
  handleSortChange = (sortOption) => {
    const { disabled, readonly, onSortChange } = this.props;
    if (disabled || readonly)
      return;
    this.setState({ currentSort: sortOption });
    onSortChange?.(sortOption);
  };
  handleFilterChange = (filterOptions) => {
    const { disabled, readonly, onFilterChange } = this.props;
    if (disabled || readonly)
      return;
    this.setState({ currentFilters: filterOptions });
    onFilterChange?.(filterOptions);
  };
  handlePageChange = (page) => {
    const { disabled, readonly, onPageChange } = this.props;
    if (disabled || readonly)
      return;
    this.setState({ currentPage: page });
    onPageChange?.(page);
  };
  handleLoadMore = () => {
    const { disabled, readonly, onLoadMore } = this.props;
    if (disabled || readonly)
      return;
    onLoadMore?.();
  };
  clearSelection = () => {
    this.setState({
      currentFilters: []
    });
  };
  formatTimestamp = (date) => {
    const now = new Date;
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (days > 0) {
      return `${days} day${days !== 1 ? "s" : ""} ago`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? "s" : ""} ago`;
    } else if (minutes > 0) {
      return `${minutes} minute${minutes !== 1 ? "s" : ""} ago`;
    } else {
      return "Just now";
    }
  };
  getAuthorInitials = (author) => {
    if (author.name) {
      return author.name.split(" ").map((n) => n[0]).join("").toUpperCase();
    }
    return "U";
  };
  renderPostAuthor = (author) => {
    const { authorRender, showVerificationBadges } = this.props;
    if (authorRender) {
      return authorRender(author);
    }
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
      className: "feed-section-post-author",
      children: [
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-avatar",
          children: author.avatar ? /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("img", {
            src: author.avatar,
            alt: author.name,
            className: "feed-section-post-avatar-image"
          }, undefined, false, undefined, this) : /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
            className: "feed-section-post-avatar-placeholder",
            children: this.getAuthorInitials(author)
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-author-info",
          children: [
            /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
              className: "feed-section-post-author-name",
              children: [
                author.name,
                showVerificationBadges && author.isVerified && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
                  className: "feed-section-post-verification-badge",
                  title: "Verified User",
                  children: "✓"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            author.username && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
              className: "feed-section-post-author-username",
              children: [
                "@",
                author.username
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  };
  renderPostContent = (post) => {
    const { contentRender } = this.props;
    if (contentRender) {
      return contentRender(post);
    }
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
      className: "feed-section-post-content",
      children: [
        post.content.text && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("p", {
          className: "feed-section-post-text",
          children: post.content.text
        }, undefined, false, undefined, this),
        post.content.images && post.content.images.length > 0 && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-images",
          children: post.content.images.map((image, index) => /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
            className: "feed-section-post-image",
            children: /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("img", {
              src: image,
              alt: `Post image ${index + 1}`
            }, undefined, false, undefined, this)
          }, index, false, undefined, this))
        }, undefined, false, undefined, this),
        post.content.videos && post.content.videos.length > 0 && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-videos",
          children: post.content.videos.map((video, index) => /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
            className: "feed-section-post-video",
            children: /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("video", {
              src: video,
              controls: true
            }, undefined, false, undefined, this)
          }, index, false, undefined, this))
        }, undefined, false, undefined, this),
        post.content.links && post.content.links.length > 0 && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-links",
          children: post.content.links.map((link, index) => /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("a", {
            href: link.url,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "feed-section-post-link",
            children: [
              link.thumbnail && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("img", {
                src: link.thumbnail,
                alt: link.title,
                className: "feed-section-post-link-thumbnail"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
                className: "feed-section-post-link-info",
                children: [
                  link.title && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
                    className: "feed-section-post-link-title",
                    children: link.title
                  }, undefined, false, undefined, this),
                  link.description && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
                    className: "feed-section-post-link-description",
                    children: link.description
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, index, true, undefined, this))
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  };
  renderPostActions = (post) => {
    const {
      actionsRender,
      showLikeCounts,
      showCommentCounts,
      showShareCounts,
      showViewCounts
    } = this.props;
    if (actionsRender) {
      return actionsRender(post);
    }
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
      className: "feed-section-post-stats",
      children: [
        showLikeCounts && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: `feed-section-post-stat ${post.isLiked ? "liked" : ""}`,
          onClick: () => this.handlePostLike(post),
          children: [
            "❤️ ",
            post.likes || 0
          ]
        }, undefined, true, undefined, this),
        showCommentCounts && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-stat",
          onClick: () => this.handlePostComment(post),
          children: [
            "\uD83D\uDCAC ",
            post.comments || 0
          ]
        }, undefined, true, undefined, this),
        showShareCounts && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-stat",
          onClick: () => this.handlePostShare(post),
          children: [
            "\uD83D\uDD04 ",
            post.shares || 0
          ]
        }, undefined, true, undefined, this),
        showViewCounts && post.views && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-stat",
          children: [
            "\uD83D\uDC41️ ",
            post.views
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  };
  renderPost = (post, index) => {
    const {
      postRender,
      showTimestamps,
      showCategories,
      showTags,
      showActions
    } = this.props;
    if (postRender) {
      return postRender(post, index);
    }
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
      className: "feed-section-post",
      onClick: () => this.handlePostClick(post),
      role: "article",
      "aria-label": `Post by ${post.author.name}`,
      children: [
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-header",
          children: [
            this.renderPostAuthor(post.author),
            showTimestamps && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
              className: "feed-section-post-timestamp",
              children: this.formatTimestamp(post.timestamp)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        this.renderPostContent(post),
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
          className: "feed-section-post-footer",
          children: [
            showActions && this.renderPostActions(post),
            showCategories && post.category && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
              className: "feed-section-post-categories",
              children: /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
                className: "feed-section-post-category",
                children: post.category
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            showTags && post.tags && post.tags.length > 0 && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
              className: "feed-section-post-tags",
              children: post.tags.map((tag, index2) => /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("span", {
                className: "feed-section-post-tag",
                children: [
                  "#",
                  tag
                ]
              }, index2, true, undefined, this))
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, post.id, true, undefined, this);
  };
  renderSortOptions = () => {
    const { sortOptions, sortOptionsRender } = this.props;
    const { currentSort } = this.state;
    if (!sortOptions || sortOptions.length === 0)
      return null;
    if (sortOptionsRender) {
      return sortOptionsRender(sortOptions);
    }
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("select", {
      className: "feed-section-button",
      value: currentSort?.id || "",
      onChange: (e) => {
        const selectedOption = sortOptions.find((option) => option.id === e.target.value);
        if (selectedOption) {
          this.handleSortChange(selectedOption);
        }
      },
      children: sortOptions.map((option) => /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("option", {
        value: option.id,
        children: option.label
      }, option.id, false, undefined, this))
    }, undefined, false, undefined, this);
  };
  renderFilterOptions = () => {
    const { filterOptions, filterOptionsRender } = this.props;
    const { currentFilters } = this.state;
    if (!filterOptions || filterOptions.length === 0)
      return null;
    if (filterOptionsRender) {
      return filterOptionsRender(filterOptions);
    }
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
      className: "feed-section-filters",
      children: filterOptions.map((filter) => /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("label", {
        className: "feed-section-filter",
        children: [
          /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("input", {
            type: "checkbox",
            checked: currentFilters.some((f) => f.id === filter.id),
            onChange: (e) => {
              const newFilters = e.target.checked ? [...currentFilters, filter] : currentFilters.filter((f) => f.id !== filter.id);
              this.handleFilterChange(newFilters);
            }
          }, undefined, false, undefined, this),
          filter.label
        ]
      }, filter.id, true, undefined, this))
    }, undefined, false, undefined, this);
  };
  renderPagination = () => {
    const { pagination, paginationRender } = this.props;
    const { currentPage } = this.state;
    if (!pagination)
      return null;
    if (paginationRender) {
      return paginationRender(pagination);
    }
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
      variant: "default",
      className: "feed-section-pagination",
      children: [
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Button_default, {
          variant: "ghost",
          size: "sm",
          theme: this.props.theme,
          className: "feed-section-pagination-button",
          disabled: !pagination.hasPreviousPage,
          onClick: () => this.handlePageChange(currentPage - 1),
          children: /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
            variant: "body2",
            children: "← Previous"
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
          variant: "body2",
          className: "feed-section-pagination-info",
          children: [
            "Page ",
            currentPage,
            " of ",
            pagination.totalPages
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Button_default, {
          variant: "ghost",
          size: "sm",
          theme: this.props.theme,
          className: "feed-section-pagination-button",
          disabled: !pagination.hasNextPage,
          onClick: () => this.handlePageChange(currentPage + 1),
          children: /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
            variant: "body2",
            children: "Next →"
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  };
  renderLoading = () => {
    const { loadingMessage } = this.props;
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
      variant: "default",
      className: "feed-section-loading",
      children: [
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
          variant: "default",
          className: "feed-section-spinner",
          children: "⏳"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
          variant: "body2",
          children: loadingMessage
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  };
  renderError = (error) => {
    const { theme } = this.props;
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
      variant: "default",
      className: css`
        padding: ${theme.spacing.lg};
        background: ${theme.colors.semantic.error};
        color: ${theme.colors.text.inverse};
        border-radius: ${theme.radius.md};
        text-align: center;
      `,
      children: [
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
          variant: "h4",
          className: css`
          font-size: ${theme.typography.fontSize.lg};
          font-weight: ${theme.typography.fontWeight.semibold};
          margin-bottom: ${theme.spacing.sm};
        `,
          children: "\uD83D\uDEA8 FeedSection Error"
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
          variant: "body2",
          className: css`
          font-size: ${theme.typography.fontSize.base};
          margin: 0 0 ${theme.spacing.md} 0;
        `,
          children: error.message
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Button_default, {
          variant: "primary",
          size: "sm",
          theme,
          onClick: () => window.location.reload(),
          children: /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
            variant: "body2",
            children: "\uD83D\uDD04 Reload"
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  };
  render() {
    const {
      theme,
      variant = "default",
      size = "md",
      layout = "list",
      bordered = false,
      disabled = false,
      readonly = false,
      loading = false,
      showSortOptions = true,
      showFilterOptions = true,
      showPagination = true,
      showLoadMore = false,
      showActions = true,
      showTimestamps = true,
      showAvatars = true,
      showVerificationBadges = true,
      showLikeCounts = true,
      showCommentCounts = true,
      showShareCounts = true,
      showViewCounts = true,
      showCategories = true,
      showTags = true,
      emptyMessage,
      errorMessage,
      maxPosts,
      postsPerPage,
      className,
      testId,
      id,
      ariaLabel,
      ariaDescribedBy,
      ariaLive = "polite"
    } = this.props;
    const { isMounted, posts } = this.state;
    if (!isMounted) {
      return null;
    }
    if (loading) {
      return this.renderLoading();
    }
    const displayPosts = maxPosts ? posts.slice(0, maxPosts) : posts;
    const feedSectionStyles = createFeedSectionStyles(theme, {
      variant,
      size,
      layout,
      bordered,
      disabled,
      loading,
      hasPosts: displayPosts.length > 0,
      hasSortOptions: showSortOptions,
      hasFilterOptions: showFilterOptions,
      hasPagination: showPagination
    });
    const responsiveStyles = createResponsiveStyles(theme);
    const animations = createFeedSectionAnimations();
    return /* @__PURE__ */ jsx_dev_runtime5.jsxDEV("div", {
      className: css`${feedSectionStyles} ${responsiveStyles} ${animations}`,
      ref: this.feedSectionRef,
      role: "region",
      "aria-label": ariaLabel || "Feed Section",
      "aria-live": ariaLive,
      "data-testid": testId,
      id,
      children: [
        (showSortOptions || showFilterOptions) && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
          variant: "default",
          className: "feed-section-header",
          children: [
            /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
              variant: "h2",
              className: "feed-section-title",
              children: [
                "Feed (",
                displayPosts.length,
                ")"
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
              variant: "default",
              className: "feed-section-actions",
              children: [
                showSortOptions && this.renderSortOptions(),
                showFilterOptions && this.renderFilterOptions()
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
          variant: "default",
          className: "feed-section-content",
          children: displayPosts.length > 0 ? /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
            variant: "default",
            className: "feed-section-posts",
            children: displayPosts.map((post, index) => this.renderPost(post, index))
          }, undefined, false, undefined, this) : /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
            variant: "default",
            className: "feed-section-empty",
            children: [
              /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
                variant: "default",
                className: "feed-section-empty-icon",
                children: "\uD83D\uDCED"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
                variant: "body2",
                className: "feed-section-empty-text",
                children: emptyMessage
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        }, undefined, false, undefined, this),
        showPagination && this.renderPagination(),
        showLoadMore && /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Container_default, {
          variant: "default",
          className: "feed-section-footer",
          children: /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Button_default, {
            variant: "ghost",
            size: "md",
            theme: this.props.theme,
            className: "feed-section-load-more",
            onClick: this.handleLoadMore,
            disabled: disabled || readonly,
            children: /* @__PURE__ */ jsx_dev_runtime5.jsxDEV(Text_default, {
              variant: "body2",
              children: "Load More"
            }, undefined, false, undefined, this)
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
}
var FeedSection_default = FeedSection;
export {
  FeedSection_default as default
};
