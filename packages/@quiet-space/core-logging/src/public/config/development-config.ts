/**
 * Development Logging Configuration
 * 
 * Development-friendly configuration with verbose logging and
 * enhanced debugging features
 */

import { ILoggingSystemConfig } from '../types';
import { LogLevel } from '../types/LogLevelTypes';

export const developmentLoggingConfig: ILoggingSystemConfig = {
  defaultLevel: LogLevel.DEBUG,

  loggers: {
    'root': {
      category: 'root',
      level: LogLevel.DEBUG,
      additive: false,
      appenders: ['console'],
      includeCaller: true,
      properties: {
        environment: 'development'
      }
    },
    'app': {
      category: 'app',
      level: LogLevel.DEBUG,
      additive: true,
      appenders: ['console'],
      includeCaller: true,
      properties: {
        environment: 'development'
      }
    },
    'app.auth': {
      category: 'app.auth',
      level: LogLevel.DEBUG,
      additive: true,
      appenders: ['console'],
      includeCaller: true,
      properties: {
        environment: 'development',
        sensitive: true
      }
    },
    'app.websocket': {
      category: 'app.websocket',
      level: LogLevel.DEBUG,
      additive: true,
      appenders: ['console'],
      includeCaller: true,
      properties: {
        environment: 'development',
        sensitive: true
      }
    },
    'app.post': {
      category: 'app.post',
      level: LogLevel.DEBUG,
      additive: true,
      appenders: ['console'],
      includeCaller: true,
      properties: {
        environment: 'development'
      }
    },
    'app.notification': {
      category: 'app.notification',
      level: LogLevel.DEBUG,
      additive: true,
      appenders: ['console'],
      includeCaller: true,
      properties: {
        environment: 'development'
      }
    },
    'app.components': {
      category: 'app.components',
      level: LogLevel.DEBUG,
      additive: true,
      appenders: ['console'],
      includeCaller: true,
      properties: {
        environment: 'development'
      }
    }
  },

  appenders: {
    console: {
      name: 'console',
      type: 'console',
      active: true,
      layout: {
        name: 'console',
        type: 'pretty',
        includeColors: true,
        pattern: '%d{HH:mm:ss.SSS} [%level] %category - %message'
      },
      properties: {
        enableColors: true,
        timestampFormat: 'HH:mm:ss.SSS'
      }
    }
  },

  layouts: {
    pretty: {
      name: 'pretty',
      type: 'pretty',
      includeColors: true,
      pattern: '%d{HH:mm:ss.SSS} [%level] %category - %message'
    },
    console: {
      name: 'console',
      type: 'pretty',
      includeColors: true,
      pattern: '%d{HH:mm:ss.SSS} [%level] %category - %message'
    }
  },

  properties: {
    environment: 'development',
    version: '1.0.0',
    service: 'quiet-space-frontend'
  },

  security: {
    enableSanitization: false, // Disabled in development for easier debugging
    sensitiveFields: [],
    maskChar: '*',
    partialMask: false,
    customRules: []
  },

  performance: {
    enableLazyEvaluation: true,
    enableBatching: false,
    monitoring: {
      enabled: true,
      sampleRate: 1.0 // Full sampling in development
    }
  }
};
