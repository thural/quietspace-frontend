/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Lazy Loading Example
 *
 * Demonstrates how to use the lazy loading system.
 */

import { loadAuthBasic, loadAuthMFA, loadAuthProviders, loadAuthSecurity } from './index';

/**
 * Example of lazy loading authentication modules
 */
export const LazyAuthExample = async () => {
    console.log('=== Lazy Loading Example ===');

    try {
        // Load basic auth module
        console.log('Loading basic auth...');
        const basicAuth = await loadAuthBasic();
        console.log('Basic auth loaded:', basicAuth);

        // Load MFA module
        console.log('Loading MFA...');
        const mfaAuth = await loadAuthMFA();
        console.log('MFA loaded:', mfaAuth);

        // Load providers module
        console.log('Loading providers...');
        const providersAuth = await loadAuthProviders();
        console.log('Providers loaded:', providersAuth);

        // Load security module
        console.log('Loading security...');
        const securityAuth = await loadAuthSecurity();
        console.log('Security loaded:', securityAuth);

        console.log('=== All modules loaded successfully ===');
    } catch (error) {
        console.error('Error in lazy loading example:', error);
    }
};

/**
 * Example of loading specific modules
 */
export const LoadSpecificExample = async (feature: 'basic' | 'mfa' | 'providers' | 'security') => {
    console.log('=== Loading ' + feature + ' module ===');

    try {
        switch (feature) {
            case 'basic':
                const basicAuth = await loadAuthBasic();
                console.log('Basic auth loaded:', basicAuth);
                break;

            case 'mfa':
                const mfaAuth = await loadAuthMFA();
                console.log('MFA loaded:', mfaAuth);
                break;

            case 'providers':
                const providersAuth = await loadAuthProviders();
                console.log('Providers loaded:', providersAuth);
                break;

            case 'security':
                const securityAuth = await loadAuthSecurity();
                console.log('Security loaded:', securityAuth);
                break;
        }

        console.log('=== ' + feature + ' module loaded successfully ===');
    } catch (error) {
        console.error('Error loading ' + feature + ' module: ', error);
    }
};
