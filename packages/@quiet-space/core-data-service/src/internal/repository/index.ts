/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * @internal
 * Internal use only - not part of public API
 */

/**
 * Repository Bundle
 *
 * Provides data repository services with CRUD operations.
 * This bundle handles data access patterns and repository management.
 */

/**
 * Repository Interface
 */
export interface IRepository<T, ID = string> {
    /**
     * Gets entity by ID
     * @param id - Entity ID
     * @returns Promise resolving to entity or null
     */
    get(id: ID): Promise<T | null>;

    /**
     * Gets all entities
     * @param options - Query options
     * @returns Promise resolving to array of entities
     */
    getAll(options?: RepositoryQueryOptions): Promise<T[]>;

    /**
     * Creates new entity
     * @param entity - Entity to create
     * @returns Promise resolving to created entity
     */
    create(entity: Omit<T, 'id'>): Promise<T>;

    /**
     * Updates entity
     * @param id - Entity ID
     * @param updates - Updates to apply
     * @returns Promise resolving to updated entity
     */
    update(id: ID, updates: Partial<T>): Promise<T>;

    /**
     * Deletes entity
     * @param id - Entity ID
     * @returns Promise resolving to delete result
     */
    delete(id: ID): Promise<boolean>;

    /**
     * Finds entities by criteria
     * @param criteria - Search criteria
     * @returns Promise resolving to matching entities
     */
    find(criteria: RepositoryCriteria): Promise<T[]>;

    /**
     * Counts entities
     * @param criteria - Optional criteria
     * @returns Promise resolving to count
     */
    count(criteria?: RepositoryCriteria): Promise<number>;

    /**
     * Checks if entity exists
     * @param id - Entity ID
     * @returns Promise resolving to existence check
     */
    exists(id: ID): Promise<boolean>;
}

/**
 * Repository Query Options
 */
export interface RepositoryQueryOptions {
    /** Limit results */
    limit?: number;
    /** Skip results */
    skip?: number;
    /** Sort by field */
    sortBy?: string;
    /** Sort direction */
    sortOrder?: 'asc' | 'desc';
    /** Include fields */
    include?: string[];
    /** Exclude fields */
    exclude?: string[];
}

/**
 * Repository Criteria
 */
export interface RepositoryCriteria {
    /** Field filters */
    [key: string]: any;
}

/**
 * Repository Criteria Operator
 */
export interface RepositoryCriteriaOperator<T> {
    /** Operator type */
    $eq?: T;
    /** Not equal */
    $ne?: T;
    /** Greater than */
    $gt?: T;
    /** Greater than or equal */
    $gte?: T;
    /** Less than */
    $lt?: T;
    /** Less than or equal */
    $lte?: T;
    /** In array */
    $in?: T[];
    /** Not in array */
    $nin?: T[];
    /** Contains string */
    $contains?: string;
    /** Starts with string */
    $startsWith?: string;
    /** Ends with string */
    $endsWith?: string;
    /** Regular expression */
    $regex?: RegExp;
}

/**
 * Repository Configuration
 */
export interface RepositoryConfig {
    /** Cache enabled */
    cache?: boolean;
    /** Cache TTL in milliseconds */
    cacheTTL?: number;
    /** Default query options */
    defaultOptions?: RepositoryQueryOptions;
    /** Entity name */
    entityName?: string;
    /** Primary key field */
    primaryKey?: string;
}

/**
 * Creates repository instance
 * @param config - Repository configuration
 * @returns Repository instance
 */
export function createRepository<T, ID = string>(config?: RepositoryConfig): IRepository<T, ID> {
    return new Repository<T, ID>(config);
}

/**
 * Repository Implementation
 */
class Repository<T, ID = string> implements IRepository<T, ID> {
    private config: Required<RepositoryConfig>;
    private cache = new Map<string, { data: T; timestamp: number }>();
    private data = new Map<ID, T>();
    private primaryKey: string;

    constructor(config?: RepositoryConfig) {
        this.config = {
            cache: true,
            cacheTTL: 5 * 60 * 1000, // 5 minutes
            defaultOptions: {},
            entityName: 'entity',
            primaryKey: 'id',
            ...config
        };
        this.primaryKey = this.config.primaryKey;
    }

    async get(id: ID): Promise<T | null> {
        // Check cache first
        if (this.config.cache) {
            const cached = this.cache.get(this.getCacheKey(id));
            if (cached && Date.now() - cached.timestamp < this.config.cacheTTL) {
                return cached.data;
            }
        }

        // Get from data store
        const entity = this.data.get(id);

        if (entity && this.config.cache) {
            this.cache.set(this.getCacheKey(id), {
                data: entity,
                timestamp: Date.now()
            });
        }

        return entity || null;
    }

    async getAll(options?: RepositoryQueryOptions): Promise<T[]> {
        const entities = Array.from(this.data.values());

        let result = entities;

        // Apply filters
        if (options?.include) {
            result = result.map(entity => this.pickFields(entity, options.include || []));
        }

        if (options?.exclude) {
            result = result.map(entity => this.omitFields(entity, options.exclude || []));
        }

        // Apply sorting
        if (options?.sortBy) {
            result = this.sortEntities(result, options.sortBy, options.sortOrder);
        }

        // Apply pagination
        if (options?.skip) {
            result = result.slice(options.skip);
        }

        if (options?.limit) {
            result = result.slice(0, options.limit);
        }

        return result;
    }

    async create(entity: Omit<T, 'id'>): Promise<T> {
        const id = this.generateId();
        const newEntity = { ...entity, [this.primaryKey]: id } as T;

        this.data.set(id, newEntity);

        // Update cache
        if (this.config.cache) {
            this.cache.set(this.getCacheKey(id), {
                data: newEntity,
                timestamp: Date.now()
            });
        }

        return newEntity;
    }

    async update(id: ID, updates: Partial<T>): Promise<T> {
        const existing = this.data.get(id);
        if (!existing) {
            throw new Error(`Entity with id ${id} not found`);
        }

        const updated = { ...existing, ...updates };
        this.data.set(id, updated);

        // Update cache
        if (this.config.cache) {
            this.cache.set(this.getCacheKey(id), {
                data: updated,
                timestamp: Date.now()
            });
        }

        return updated;
    }

    async delete(id: ID): Promise<boolean> {
        const existed = this.data.has(id);

        if (existed) {
            this.data.delete(id);

            // Remove from cache
            if (this.config.cache) {
                this.cache.delete(this.getCacheKey(id));
            }
        }

        return existed;
    }

    async find(criteria: RepositoryCriteria): Promise<T[]> {
        const entities = Array.from(this.data.values());

        return entities.filter(entity => {
            return this.matchesCriteria(entity, criteria);
        });
    }

    async count(criteria?: RepositoryCriteria): Promise<number> {
        if (!criteria) {
            return this.data.size;
        }

        const entities = await this.find(criteria);
        return entities.length;
    }

    async exists(id: ID): Promise<boolean> {
        return this.data.has(id);
    }

    private getCacheKey(id: ID): string {
        return `${this.config.entityName}:${id}`;
    }

    private generateId(): ID {
        return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}` as ID;
    }

    private pickFields(entity: any, fields: string[]): any {
        const result = {} as any;

        for (const field of fields) {
            if (field in entity) {
                result[field] = entity[field];
            }
        }

        return result;
    }

    private omitFields(entity: any, fields: string[]): any {
        const result = { ...entity };

        for (const field of fields) {
            delete result[field];
        }

        return result;
    }

    private sortEntities(entities: T[], sortBy: string, sortOrder: 'asc' | 'desc' = 'asc'): T[] {
        return entities.sort((a, b) => {
            const aValue = (a as any)[sortBy];
            const bValue = (b as any)[sortBy];

            if (aValue < bValue) {
                return sortOrder === 'asc' ? -1 : 1;
            }
            if (aValue > bValue) {
                return sortOrder === 'asc' ? 1 : -1;
            }
            return 0;
        });
    }

    private matchesCriteria(entity: any, criteria: RepositoryCriteria): boolean {
        for (const [field, value] of Object.entries(criteria)) {
            const entityValue = entity[field];

            if (!this.matchesField(entityValue, value)) {
                return false;
            }
        }

        return true;
    }

    private matchesField(entityValue: any, criteria: any): boolean {
        // Handle primitive values
        if (typeof criteria !== 'object' || criteria === null) {
            return entityValue === criteria;
        }

        // Handle operator objects
        if (criteria.$eq !== undefined) {
            return entityValue === criteria.$eq;
        }
        if (criteria.$ne !== undefined) {
            return entityValue !== criteria.$ne;
        }
        if (criteria.$gt !== undefined) {
            return entityValue > criteria.$gt;
        }
        if (criteria.$gte !== undefined) {
            return entityValue >= criteria.$gte;
        }
        if (criteria.$lt !== undefined) {
            return entityValue < criteria.$lt;
        }
        if (criteria.$lte !== undefined) {
            return entityValue <= criteria.$lte;
        }
        if (criteria.$in !== undefined) {
            return criteria.$in.includes(entityValue);
        }
        if (criteria.$nin !== undefined) {
            return !criteria.$nin.includes(entityValue);
        }
        if (criteria.$contains !== undefined) {
            return typeof entityValue === 'string' && entityValue.includes(criteria.$contains);
        }
        if (criteria.$startsWith !== undefined) {
            return typeof entityValue === 'string' && entityValue.startsWith(criteria.$startsWith);
        }
        if (criteria.$endsWith !== undefined) {
            return typeof entityValue === 'string' && entityValue.endsWith(criteria.$endsWith);
        }
        if (criteria.$regex !== undefined) {
            return criteria.$regex.test(String(entityValue));
        }

        return true;
    }

    /**
     * Clears cache
     */
    clearCache(): void {
        this.cache.clear();
    }

    /**
     * Gets cache statistics
     * @returns Cache statistics
     */
    getCacheStats(): { size: number; keys: string[] } {
        return {
            size: this.cache.size,
            keys: Array.from(this.cache.keys())
        };
    }

    /**
     * Gets data statistics
     * @returns Data statistics
     */
    getDataStats(): { size: number; keys: ID[] } {
        return {
            size: this.data.size,
            keys: Array.from(this.data.keys())
        };
    }
}

/**
 * Default repository configuration
 */
export const DEFAULT_REPOSITORY_CONFIG: RepositoryConfig = {
    cache: true,
    cacheTTL: 5 * 60 * 1000, // 5 minutes
    defaultOptions: {},
    entityName: 'entity',
    primaryKey: 'id'
};

/**
 * Creates default repository
 * @returns Repository with default configuration
 */
export function createDefaultRepository<T, ID = string>(): IRepository<T, ID> {
    return createRepository<T, ID>(DEFAULT_REPOSITORY_CONFIG);
}

/**
 * Repository utility functions
 */
export const RepositoryUtils = {
    /**
     * Creates criteria builder
     * @returns Criteria builder
     */
    createCriteria: (): RepositoryCriteriaBuilder => {
        return new RepositoryCriteriaBuilder();
    },

    /**
     * Creates query options
     * @param options - Query options
     * @returns Query options
     */
    createQueryOptions: (options: Partial<RepositoryQueryOptions>) => {
        return {
            limit: 100,
            skip: 0,
            sortBy: 'id',
            sortOrder: 'asc',
            ...options
        };
    },

    /**
     * Validates entity
     * @param entity - Entity to validate
     * @param schema - Validation schema
     * @returns Validation result
     */
    validateEntity(entity: any, schema: RepositoryValidationSchema): RepositoryValidationResult {
        const errors: string[] = [];

        for (const [field, rules] of Object.entries(schema)) {
            const value = entity[field];

            if (rules.required && (value === undefined || value === null)) {
                errors.push(`${field} is required`);
            }

            if (rules.type && value !== undefined && typeof value !== rules.type) {
                errors.push(`${field} must be of type ${rules.type}`);
            }

            if (rules.minLength && typeof value === 'string' && value.length < rules.minLength) {
                errors.push(`${field} must be at least ${rules.minLength} characters`);
            }

            if (rules.maxLength && typeof value === 'string' && value.length > rules.maxLength) {
                errors.push(`${field} must be no more than ${rules.maxLength} characters`);
            }

            if (rules.min && typeof value === 'number' && value < rules.min) {
                errors.push(`${field} must be at least ${rules.min}`);
            }

            if (rules.max && typeof value === 'number' && value > rules.max) {
                errors.push(`${field} must be no more than ${rules.max}`);
            }

            if (rules.pattern && typeof value === 'string' && !rules.pattern.test(value)) {
                errors.push(`${field} does not match required pattern`);
            }
        }

        return {
            isValid: errors.length === 0,
            errors
        };
    }
};

/**
 * Repository Criteria Builder
 */
class RepositoryCriteriaBuilder {
    private criteria: RepositoryCriteria = {};

    eq(field: string, value: any): this {
        (this.criteria as any)[field] = { $eq: value };
        return this;
    }

    ne(field: string, value: any): this {
        (this.criteria as any)[field] = { $ne: value };
        return this;
    }

    gt(field: string, value: any): this {
        (this.criteria as any)[field] = { $gt: value };
        return this;
    }

    gte(field: string, value: any): this {
        (this.criteria as any)[field] = { $gte: value };
        return this;
    }

    lt(field: string, value: any): this {
        (this.criteria as any)[field] = { $lt: value };
        return this;
    }

    lte(field: string, value: any): this {
        (this.criteria as any)[field] = { $lte: value };
        return this;
    }

    in(field: string, values: any[]): this {
        (this.criteria as any)[field] = { $in: values };
        return this;
    }

    nin(field: string, values: any[]): this {
        (this.criteria as any)[field] = { $nin: values };
        return this;
    }

    contains(field: string, value: string): this {
        (this.criteria as any)[field] = { $contains: value };
        return this;
    }

    startsWith(field: string, value: string): this {
        (this.criteria as any)[field] = { $startsWith: value };
        return this;
    }

    endsWith(field: string, value: string): this {
        (this.criteria as any)[field] = { $endsWith: value };
        return this;
    }

    regex(field: string, pattern: RegExp): this {
        (this.criteria as any)[field] = { $regex: pattern };
        return this;
    }

    build(): RepositoryCriteria {
        return this.criteria;
    }
}

/**
 * Repository Validation Schema
 */
export interface RepositoryValidationSchema {
    [key: string]: {
        required?: boolean;
        type?: string;
        minLength?: number;
        maxLength?: number;
        min?: number;
        max?: number;
        pattern?: RegExp;
    };
}

/**
 * Repository Validation Result
 */
export interface RepositoryValidationResult {
    isValid: boolean;
    errors: string[];
}

// Bundle information
export const REPOSITORY_BUNDLE_VERSION = '1.0.0';
export const REPOSITORY_BUNDLE_INFO = {
    name: 'Repository Bundle',
    version: '1.0.0',
    description: 'Data repository services with CRUD operations',
    features: [
        'CRUD operations',
        'Query criteria',
        'Caching support',
        'Pagination',
        'Sorting',
        'Field selection',
        'Validation',
        'Type safety'
    ]
};
