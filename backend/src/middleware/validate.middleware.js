/**
 * Validation Middleware
 * Validates request body, params, or query against Joi schema
 */

/**
 * Validate request data against schema
 * @param {Joi.Schema} schema - Joi schema for validation
 * @param {string} source - Source of data ('body', 'params', 'query')
 * @returns {function} Express middleware function
 */
export const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const dataToValidate = req[source];

    const { error, value } = schema.validate(dataToValidate, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const messages = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      return res.status(400).json({
        error: 'Validation Error',
        details: messages,
        timestamp: new Date().toISOString(),
      });
    }

    // Replace original data with validated and cleaned data
    req[source] = value;
    next();
  };
};

export default validate;
