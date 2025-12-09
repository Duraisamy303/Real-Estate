/**
 * Validation utility functions
 */

/**
 * Validate required fields
 * @param {object} obj - Object to validate
 * @param {array} fields - Required fields
 * @returns {object} Validation result { isValid, errors }
 */
export const validateRequiredFields = (obj, fields) => {
  const errors = [];
  
  fields.forEach((field) => {
    if (!obj[field] || obj[field].toString().trim() === '') {
      errors.push(`${field} is required`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Validate field type
 * @param {any} value - Value to validate
 * @param {string} type - Expected type
 * @returns {boolean} Is valid type
 */
export const isValidType = (value, type) => {
  if (type === 'array') return Array.isArray(value);
  if (type === 'object') return typeof value === 'object' && value !== null && !Array.isArray(value);
  return typeof value === type;
};

/**
 * Validate string length
 * @param {string} str - String to validate
 * @param {number} min - Minimum length
 * @param {number} max - Maximum length
 * @returns {boolean} Is valid length
 */
export const isValidLength = (str, min, max = null) => {
  const length = str.length;
  if (max === null) return length >= min;
  return length >= min && length <= max;
};

/**
 * Validate number range
 * @param {number} num - Number to validate
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {boolean} Is in range
 */
export const isInRange = (num, min, max) => {
  return num >= min && num <= max;
};

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} Is valid URL
 */
export const isValidURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} Validation result { strength, score, feedback }
 */
export const validatePasswordStrength = (password) => {
  let score = 0;
  const feedback = [];
  
  if (!password || password.length < 6) {
    feedback.push('Password must be at least 6 characters');
    return { strength: 'weak', score: 0, feedback };
  }
  
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  
  if (/[a-z]/.test(password)) {
    score++;
  } else {
    feedback.push('Add lowercase letters');
  }
  
  if (/[A-Z]/.test(password)) {
    score++;
  } else {
    feedback.push('Add uppercase letters');
  }
  
  if (/[0-9]/.test(password)) {
    score++;
  } else {
    feedback.push('Add numbers');
  }
  
  if (/[^a-zA-Z0-9]/.test(password)) {
    score++;
  } else {
    feedback.push('Add special characters');
  }
  
  let strength = 'weak';
  if (score >= 4) strength = 'good';
  if (score >= 5) strength = 'strong';
  if (score >= 6) strength = 'very strong';
  
  return { strength, score, feedback };
};

/**
 * Sanitize string input
 * @param {string} str - String to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeString = (str) => {
  return str
    .trim()
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '');
};

export default {
  validateRequiredFields,
  isValidType,
  isValidLength,
  isInRange,
  isValidURL,
  validatePasswordStrength,
  sanitizeString,
};
