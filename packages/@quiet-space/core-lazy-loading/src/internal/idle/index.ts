/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Idle Time Optimization System
 *
 * Provides background loading during browser idle periods,
 * with task queuing and priority management.
 */

import { loadAuthBasic, loadAuthMFA, loadAuthProviders, loadAuthSecurity } from '../index';

// Task priority levels
export type TaskPriority = 'critical' | 'high' | 'medium' | 'low';

// Idle task interface
export interface IdleTask {
    id: string;
    loader: () => Promise<any>;
    priority: TaskPriority;
    timeout?: number;
    retries?: number;
    onProgress?: (progress: number) => void;
    onComplete?: (result: any) => void;
    onError?: (error: Error) => void;
}

// Idle loading configuration
export interface IdleConfig {
    maxTasksPerIdle: number;
    taskTimeout: number;
    enableRetry: boolean;
    maxRetries: number;
    priorityThreshold: TaskPriority;
}

// Task queue item with metadata
interface QueuedTask extends IdleTask {
    addedAt: number;
    attempts: number;
    status: 'queued' | 'running' | 'completed' | 'failed';
}

// Idle loading manager
export class IdleLoadingManager {
    private taskQueue: QueuedTask[] = [];
    private completedTasks = new Set<string>();
    private failedTasks = new Set<string>();
    private isProcessing = false;
    private config: IdleConfig;
    private idleCallbackSupported: boolean;
    private currentTask: QueuedTask | null = null;

    constructor(config: Partial<IdleConfig> = {}) {
        this.config = {
            maxTasksPerIdle: 3,
            taskTimeout: 10000,
            enableRetry: true,
            maxRetries: 3,
            priorityThreshold: 'medium',
            ...config
        };

        this.idleCallbackSupported = this.checkIdleCallbackSupport();
        if (this.idleCallbackSupported) {
            this.startIdleProcessing();
        }
    }

    private checkIdleCallbackSupport(): boolean {
        return 'requestIdleCallback' in window;
    }

    private startIdleProcessing(): void {
        if (!this.idleCallbackSupported) {
            // Fallback to setTimeout
            this.startFallbackProcessing();
            return;
        }

        const processIdle = (deadline: IdleDeadline) => {
            this.processTasks(deadline);
            
            // Schedule next idle callback
            requestIdleCallback(processIdle);
        };

        requestIdleCallback(processIdle);
    }

    private startFallbackProcessing(): void {
        const processFallback = () => {
            // Simulate idle deadline with 50ms time slice
            const deadline = {
                timeRemaining: () => 50,
                didTimeout: false
            };

            this.processTasks(deadline);

            // Schedule next processing cycle
            setTimeout(processFallback, 100);
        };

        setTimeout(processFallback, 100);
    }

    private async processTasks(deadline: IdleDeadline | { timeRemaining: () => number; didTimeout: boolean }): Promise<void> {
        if (this.isProcessing || this.taskQueue.length === 0) {
            return;
        }

        this.isProcessing = true;

        // Sort queue by priority and added time
        this.sortTaskQueue();

        let tasksProcessed = 0;
        const maxTasks = this.config.maxTasksPerIdle;

        while (
            this.taskQueue.length > 0 &&
            tasksProcessed < maxTasks &&
            deadline.timeRemaining() > 5 // Leave 5ms buffer
        ) {
            const task = this.getNextTask();
            if (!task) break;

            this.currentTask = task;
            await this.executeTask(task);
            tasksProcessed++;
        }

        this.currentTask = null;
        this.isProcessing = false;
    }

    private sortTaskQueue(): void {
        const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
        
        this.taskQueue.sort((a, b) => {
            const priorityDiff = priorityOrder[b.priority] - priorityOrder[a.priority];
            if (priorityDiff !== 0) return priorityDiff;
            
            // If same priority, sort by added time (FIFO)
            return a.addedAt - b.addedAt;
        });
    }

    private getNextTask(): QueuedTask | null {
        const thresholdPriority = this.config.priorityThreshold;
        const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 };
        const thresholdValue = priorityOrder[thresholdPriority];

        // Find the highest priority task that meets threshold
        for (const task of this.taskQueue) {
            if (task.status === 'queued' && priorityOrder[task.priority] >= thresholdValue) {
                return task;
            }
        }

        return null;
    }

    private async executeTask(task: QueuedTask): Promise<void> {
        task.status = 'running';
        task.attempts++;

        try {
            // Add timeout if specified
            const timeoutPromise = task.timeout ? 
                new Promise<never>((_, reject) => 
                    setTimeout(() => reject(new Error('Task timeout')), task.timeout)
                ) : null;

            const result = await Promise.race([
                task.loader(),
                ...(timeoutPromise ? [timeoutPromise] : [])
            ]);

            task.status = 'completed';
            this.completedTasks.add(task.id);
            this.removeFromQueue(task.id);

            // Call completion callback
            if (task.onComplete) {
                task.onComplete(result);
            }

            console.debug(`Idle task completed: ${task.id}`);
        } catch (error) {
            const errorObj = error instanceof Error ? error : new Error(String(error));
            
            // Retry logic
            if (this.config.enableRetry && task.attempts < (task.retries || this.config.maxRetries)) {
                task.status = 'queued';
                console.warn(`Idle task failed, retrying: ${task.id} (${task.attempts}/${task.retries || this.config.maxRetries})`);
            } else {
                task.status = 'failed';
                this.failedTasks.add(task.id);
                this.removeFromQueue(task.id);

                // Call error callback
                if (task.onError) {
                    task.onError(errorObj);
                }

                console.error(`Idle task failed permanently: ${task.id}`, errorObj);
            }
        }
    }

    private removeFromQueue(taskId: string): void {
        const index = this.taskQueue.findIndex(task => task.id === taskId);
        if (index > -1) {
            this.taskQueue.splice(index, 1);
        }
    }

    // Public API methods
    addTask(task: IdleTask): void {
        const queuedTask: QueuedTask = {
            ...task,
            addedAt: Date.now(),
            attempts: 0,
            status: 'queued'
        };

        // Skip if already completed or failed
        if (this.completedTasks.has(task.id) || this.failedTasks.has(task.id)) {
            return;
        }

        // Skip if already in queue
        if (this.taskQueue.some(t => t.id === task.id)) {
            return;
        }

        this.taskQueue.push(queuedTask);
        console.debug(`Task added to idle queue: ${task.id} (${task.priority})`);
    }

    removeTask(taskId: string): boolean {
        const index = this.taskQueue.findIndex(task => task.id === taskId);
        if (index > -1) {
            this.taskQueue.splice(index, 1);
            return true;
        }
        return false;
    }

    getTaskStatus(taskId: string): 'queued' | 'running' | 'completed' | 'failed' | 'not-found' {
        if (this.completedTasks.has(taskId)) return 'completed';
        if (this.failedTasks.has(taskId)) return 'failed';
        
        const task = this.taskQueue.find(t => t.id === taskId);
        return task ? task.status : 'not-found';
    }

    getQueueStats(): {
        queued: number;
        running: number;
        completed: number;
        failed: number;
        total: number;
        currentTask: string | null;
    } {
        const queued = this.taskQueue.filter(t => t.status === 'queued').length;
        const running = this.taskQueue.filter(t => t.status === 'running').length;

        return {
            queued,
            running,
            completed: this.completedTasks.size,
            failed: this.failedTasks.size,
            total: this.taskQueue.length + this.completedTasks.size + this.failedTasks.size,
            currentTask: this.currentTask?.id || null
        };
    }

    clearQueue(): void {
        this.taskQueue = [];
        this.completedTasks.clear();
        this.failedTasks.clear();
        this.currentTask = null;
    }

    updateConfig(config: Partial<IdleConfig>): void {
        this.config = { ...this.config, ...config };
    }

    pause(): void {
        this.isProcessing = true;
    }

    resume(): void {
        this.isProcessing = false;
    }

    destroy(): void {
        this.clearQueue();
        this.isProcessing = true; // Stop processing
    }
}

// Predefined idle tasks for common modules
export class IdleTaskPresets {
    static createAuthTask(priority: TaskPriority = 'medium'): IdleTask {
        return {
            id: 'auth-basic',
            loader: loadAuthBasic,
            priority,
            timeout: 5000,
            retries: 2,
            onComplete: () => {
                console.debug('Auth basic module loaded during idle time');
            }
        };
    }

    static createMFATask(priority: TaskPriority = 'low'): IdleTask {
        return {
            id: 'auth-mfa',
            loader: loadAuthMFA,
            priority,
            timeout: 8000,
            retries: 2,
            onComplete: () => {
                console.debug('MFA module loaded during idle time');
            }
        };
    }

    static createProvidersTask(priority: TaskPriority = 'medium'): IdleTask {
        return {
            id: 'auth-providers',
            loader: loadAuthProviders,
            priority,
            timeout: 6000,
            retries: 2,
            onComplete: () => {
                console.debug('Auth providers module loaded during idle time');
            }
        };
    }

    static createSecurityTask(priority: TaskPriority = 'low'): IdleTask {
        return {
            id: 'auth-security',
            loader: loadAuthSecurity,
            priority,
            timeout: 7000,
            retries: 2,
            onComplete: () => {
                console.debug('Auth security module loaded during idle time');
            }
        };
    }

    static createCriticalAuthTasks(): IdleTask[] {
        return [
            this.createAuthTask('critical'),
            this.createProvidersTask('high')
        ];
    }

    static createAllAuthTasks(): IdleTask[] {
        return [
            this.createAuthTask('high'),
            this.createMFATask('medium'),
            this.createProvidersTask('high'),
            this.createSecurityTask('low')
        ];
    }
}

// React hook for idle loading
export function useIdleLoading(config?: Partial<IdleConfig>) {
    const [stats, setStats] = useState(() => ({
        queued: 0,
        running: 0,
        completed: 0,
        failed: 0,
        total: 0,
        currentTask: null as string | null
    }));

    const managerRef = useRef<IdleLoadingManager | null>(null);

    useEffect(() => {
        if (!managerRef.current) {
            managerRef.current = new IdleLoadingManager(config);
        }

        const manager = managerRef.current;

        // Set up stats polling
        const interval = setInterval(() => {
            setStats(manager.getQueueStats());
        }, 1000);

        return () => {
            clearInterval(interval);
            if (managerRef.current) {
                managerRef.current.destroy();
                managerRef.current = null;
            }
        };
    }, [config]);

    const addTask = useCallback((task: IdleTask) => {
        managerRef.current?.addTask(task);
    }, []);

    const removeTask = useCallback((taskId: string) => {
        return managerRef.current?.removeTask(taskId) || false;
    }, []);

    const getTaskStatus = useCallback((taskId: string) => {
        return managerRef.current?.getTaskStatus(taskId) || 'not-found';
    }, []);

    const clearQueue = useCallback(() => {
        managerRef.current?.clearQueue();
    }, []);

    const pause = useCallback(() => {
        managerRef.current?.pause();
    }, []);

    const resume = useCallback(() => {
        managerRef.current?.resume();
    }, []);

    return {
        stats,
        addTask,
        removeTask,
        getTaskStatus,
        clearQueue,
        pause,
        resume
    };
}

// Utility functions
export const createIdleLoadingManager = (config?: Partial<IdleConfig>) => {
    return new IdleLoadingManager(config);
};

// Export singleton instance
export const idleLoadingManager = new IdleLoadingManager();

// Add common auth tasks to idle queue
idleLoadingManager.addTask(IdleTaskPresets.createAuthTask('high'));
idleLoadingManager.addTask(IdleTaskPresets.createProvidersTask('medium'));

// Import useState and useCallback for React hook
import { useState, useCallback, useRef, useEffect } from 'react';
