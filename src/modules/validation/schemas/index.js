import { required, minLength, maxLength, pattern, enumRule } from '../rules/index.js';

/**
 * User schema validation
 * @param {Object} data - User data to validate
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function userSchema(data) {
  const errors = [];

  // Validate username
  if (!required(data.username).valid) {
    errors.push('Username is required');
  } else if (!minLength(data.username, 3, 'username').valid) {
    errors.push('Username must be at least 3 characters');
  } else if (!maxLength(data.username, 20, 'username').valid) {
    errors.push('Username must be at most 20 characters');
  }

  // Validate email
  if (!required(data.email).valid) {
    errors.push('Email is required');
  } else if (!pattern(data.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'email').valid) {
    errors.push('Email format is invalid');
  }

  // Validate age
  if (data.age !== undefined && !minLength(String(data.age), 1, 'age').valid) {
    errors.push('Age must be at least 1');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Post schema validation
 * @param {Object} data - Post data to validate
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function postSchema(data) {
  const errors = [];

  // Validate title
  if (!required(data.title).valid) {
    errors.push('Title is required');
  } else if (!minLength(data.title, 5, 'title').valid) {
    errors.push('Title must be at least 5 characters');
  } else if (!maxLength(data.title, 100, 'title').valid) {
    errors.push('Title must be at most 100 characters');
  }

  // Validate content
  if (!required(data.content).valid) {
    errors.push('Content is required');
  }

  // Validate tags
  if (data.tags && !Array.isArray(data.tags)) {
    errors.push('Tags must be an array');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Comment schema validation
 * @param {Object} data - Comment data to validate
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function commentSchema(data) {
  const errors = [];

  // Validate content
  if (!required(data.content).valid) {
    errors.push('Comment content is required');
  }

  // Validate author
  if (!required(data.author).valid) {
    errors.push('Author is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Authentication schema validation
 * @param {Object} data - Auth data to validate
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function authSchema(data) {
  const errors = [];

  // Validate email
  if (!required(data.email).valid) {
    errors.push('Email is required');
  } else if (!pattern(data.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'email').valid) {
    errors.push('Email format is invalid');
  }

  // Validate password
  if (!required(data.password).valid) {
    errors.push('Password is required');
  } else if (!minLength(data.password, 6, 'password').valid) {
    errors.push('Password must be at least 6 characters');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export const schemas = {
  user: userSchema,
  post: postSchema,
  comment: commentSchema,
  auth: authSchema,
};