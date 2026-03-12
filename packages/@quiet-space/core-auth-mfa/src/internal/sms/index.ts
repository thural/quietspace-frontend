/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * SMS Bundle
 *
 * Provides SMS-based multi-factor authentication services.
 * This bundle handles SMS sending, verification, and phone number management.
 */

import type { MFAMethod } from '@quiet-space/core-authentication/mfa';

/**
 * SMS Service interface
 */
export interface ISMSService {
    /**
     * Sends SMS verification code
     * @param phoneNumber - Phone number to send code to
     * @param code - Verification code to send
     * @param template - Message template (optional)
     * @returns Promise resolving to send result
     */
    sendVerificationCode(phoneNumber: string, code: string, template?: string): Promise<SMSSendResult>;

    /**
     * Verifies SMS code
     * @param phoneNumber - Phone number
     * @param code - Code to verify
     * @returns Promise resolving to verification result
     */
    verifyCode(phoneNumber: string, code: string): Promise<SMSVerificationResult>;

    /**
     * Generates verification code
     * @param length - Code length (default: 6)
     * @returns Generated verification code
     */
    generateCode(length?: number): string;

    /**
     * Validates phone number format
     * @param phoneNumber - Phone number to validate
     * @returns True if phone number is valid
     */
    validatePhoneNumber(phoneNumber: string): boolean;

    /**
     * Formats phone number to E.164 format
     * @param phoneNumber - Phone number to format
     * @returns Formatted phone number
     */
    formatPhoneNumber(phoneNumber: string): string;

    /**
     * Gets SMS delivery status
     * @param messageId - SMS message ID
     * @returns Promise resolving to delivery status
     */
    getDeliveryStatus(messageId: string): Promise<SMSDeliveryStatus>;

    /**
     * Checks rate limit for phone number
     * @param phoneNumber - Phone number to check
     * @returns Promise resolving to rate limit status
     */
    checkRateLimit(phoneNumber: string): Promise<SMSRateLimitStatus>;
}

/**
 * SMS Send Result
 */
export interface SMSSendResult {
    /** Whether SMS was sent successfully */
    success: boolean;
    /** Message ID for tracking */
    messageId?: string;
    /** Delivery status */
    status: SMSDeliveryStatus;
    /** Error message if failed */
    error?: string;
    /** Cost of SMS (if available) */
    cost?: number;
}

/**
 * SMS Verification Result
 */
export interface SMSVerificationResult {
    /** Whether verification was successful */
    success: boolean;
    /** Remaining attempts */
    remainingAttempts: number;
    /** Time until next attempt (in seconds) */
    nextAttemptIn?: number;
    /** Error message if failed */
    error?: string;
}

/**
 * SMS Delivery Status
 */
export enum SMSDeliveryStatus {
    PENDING = 'pending',
    SENT = 'sent',
    DELIVERED = 'delivered',
    FAILED = 'failed',
    EXPIRED = 'expired'
}

/**
 * SMS Rate Limit Status
 */
export interface SMSRateLimitStatus {
    /** Whether rate limit is exceeded */
    exceeded: boolean;
    /** Number of messages sent in current window */
    sentCount: number;
    /** Maximum allowed messages in window */
    maxAllowed: number;
    /** Time until reset (in seconds) */
    resetIn?: number;
    /** Window duration (in seconds) */
    windowDuration: number;
}

/**
 * SMS Configuration
 */
export interface SMSConfig {
    /** SMS provider API key */
    apiKey?: string;
    /** SMS provider URL */
    apiUrl?: string;
    /** Default message template */
    defaultTemplate?: string;
    /** Rate limiting configuration */
    rateLimit?: {
        maxMessages: number;
        windowDuration: number; // in seconds
    };
    /** Code expiration time (in seconds) */
    codeExpiration?: number;
    /** Maximum verification attempts */
    maxAttempts?: number;
    /** Country code for formatting */
    defaultCountryCode?: string;
}

/**
 * Creates SMS service instance
 * @param config - SMS configuration
 * @returns SMS service instance
 */
export function createSMSService(config?: SMSConfig): ISMSService {
    return new MockSMSService(config);
}

/**
 * Mock SMS Service implementation
 */
class MockSMSService implements ISMSService {
    private sentMessages: Map<string, { code: string; timestamp: number; attempts: number }> = new Map();
    private rateLimitMap: Map<string, { count: number; windowStart: number }> = new Map();

    constructor(private config?: SMSConfig) { }

    async sendVerificationCode(phoneNumber: string, code: string, template?: string): Promise<SMSSendResult> {
        const rateLimitStatus = await this.checkRateLimit(phoneNumber);
        if (rateLimitStatus.exceeded) {
            return {
                success: false,
                status: SMSDeliveryStatus.FAILED,
                error: `Rate limit exceeded. Try again in ${rateLimitStatus.resetIn} seconds.`
            };
        }

        const messageId = `msg-${Date.now()}-${Math.random().toString(36).substring(2)}`;
        const formattedPhone = this.formatPhoneNumber(phoneNumber);

        // Store the sent code for verification
        this.sentMessages.set(formattedPhone, {
            code,
            timestamp: Date.now(),
            attempts: 0
        });

        // Update rate limit
        this.updateRateLimit(formattedPhone);

        const message = template || this.config?.defaultTemplate ||
            `Your verification code is: ${code}. This code will expire in 5 minutes.`;

        console.log(`Mock SMS sent to ${formattedPhone}: ${message}`);

        return {
            success: true,
            messageId,
            status: SMSDeliveryStatus.SENT,
            cost: 0.05 // Mock cost
        };
    }

    async verifyCode(phoneNumber: string, code: string): Promise<SMSVerificationResult> {
        const formattedPhone = this.formatPhoneNumber(phoneNumber);
        const storedData = this.sentMessages.get(formattedPhone);

        if (!storedData) {
            return {
                success: false,
                remainingAttempts: this.config?.maxAttempts || 3,
                error: 'No verification code sent to this phone number'
            };
        }

        const maxAttempts = this.config?.maxAttempts || 3;
        const codeExpiration = this.config?.codeExpiration || 300; // 5 minutes

        // Check if code has expired
        if (Date.now() - storedData.timestamp > codeExpiration * 1000) {
            this.sentMessages.delete(formattedPhone);
            return {
                success: false,
                remainingAttempts: 0,
                error: 'Verification code has expired'
            };
        }

        // Check if max attempts exceeded
        if (storedData.attempts >= maxAttempts) {
            this.sentMessages.delete(formattedPhone);
            return {
                success: false,
                remainingAttempts: 0,
                error: 'Maximum verification attempts exceeded'
            };
        }

        // Increment attempt count
        storedData.attempts++;

        if (code === storedData.code) {
            this.sentMessages.delete(formattedPhone);
            return {
                success: true,
                remainingAttempts: maxAttempts - storedData.attempts
            };
        } else {
            return {
                success: false,
                remainingAttempts: maxAttempts - storedData.attempts,
                error: 'Invalid verification code'
            };
        }
    }

    generateCode(length: number = 6): string {
        const digits = '0123456789';
        let code = '';
        for (let i = 0; i < length; i++) {
            code += digits.charAt(Math.floor(Math.random() * digits.length));
        }
        return code;
    }

    validatePhoneNumber(phoneNumber: string): boolean {
        // Basic phone number validation - should be improved for production
        const cleaned = phoneNumber.replace(/\D/g, '');
        return cleaned.length >= 10 && cleaned.length <= 15;
    }

    formatPhoneNumber(phoneNumber: string): string {
        // Basic E.164 formatting - should be improved for production
        let cleaned = phoneNumber.replace(/\D/g, '');

        // Add country code if missing
        if (!cleaned.startsWith('+')) {
            const defaultCode = this.config?.defaultCountryCode || '+1';
            if (cleaned.length === 10) {
                cleaned = defaultCode + cleaned;
            } else if (cleaned.length > 10) {
                cleaned = '+' + cleaned;
            }
        }

        return cleaned;
    }

    async getDeliveryStatus(_messageId: string): Promise<SMSDeliveryStatus> {
        // Mock delivery status - in real implementation would check with SMS provider
        return SMSDeliveryStatus.DELIVERED;
    }

    async checkRateLimit(phoneNumber: string): Promise<SMSRateLimitStatus> {
        const formattedPhone = this.formatPhoneNumber(phoneNumber);
        const rateLimitConfig = this.config?.rateLimit || { maxMessages: 5, windowDuration: 300 }; // 5 messages per 5 minutes
        const now = Date.now();

        let rateData = this.rateLimitMap.get(formattedPhone);
        if (!rateData || now - rateData.windowStart > rateLimitConfig.windowDuration * 1000) {
            rateData = { count: 0, windowStart: now };
            this.rateLimitMap.set(formattedPhone, rateData);
        }

        return {
            exceeded: rateData.count >= rateLimitConfig.maxMessages,
            sentCount: rateData.count,
            maxAllowed: rateLimitConfig.maxMessages,
            resetIn: rateData.windowStart + rateLimitConfig.windowDuration * 1000 - now > 0
                ? Math.ceil((rateData.windowStart + rateLimitConfig.windowDuration * 1000 - now) / 1000)
                : 0,
            windowDuration: rateLimitConfig.windowDuration
        };
    }

    private updateRateLimit(phoneNumber: string): void {
        const rateData = this.rateLimitMap.get(phoneNumber);
        if (rateData) {
            rateData.count++;
        }
    }
}

/**
 * Creates SMS method definition
 * @returns SMS method definition
 */
export function createSMSMethod(): MFAMethod {
    return {
        type: 'sms',
        name: 'SMS Verification',
        description: 'Verification codes sent via SMS to your mobile phone',
        icon: 'message',
        enabled: true,
        priority: 2,
        setupRequired: false
    };
}

// Bundle information
export const SMS_BUNDLE_VERSION = '1.0.0';
export const SMS_BUNDLE_INFO = {
    name: 'SMS Bundle',
    version: '1.0.0',
    description: 'SMS-based multi-factor authentication services',
    features: [
        'SMS verification codes',
        'Phone number validation',
        'Rate limiting',
        'Delivery tracking',
        'Configurable templates'
    ]
};
