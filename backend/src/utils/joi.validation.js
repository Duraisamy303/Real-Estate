import Joi from 'joi';

/**
 * Authentication Validation Schemas
 */
export const authValidation = {
  register: Joi.object({
    firstName: Joi.string().required().trim().min(2).max(50),
    lastName: Joi.string().required().trim().min(2).max(50),
    email: Joi.string().required().email().lowercase(),
    phone: Joi.string().required().pattern(/^[\d\s\-\+\(\)]{10,}$/),
    password: Joi.string().required().min(6).max(100),
    role: Joi.string().valid('user', 'agent', 'admin').default('user'),
  }),

  login: Joi.object({
    email: Joi.string().required().email().lowercase(),
    password: Joi.string().required(),
  }),

  changePassword: Joi.object({
    oldPassword: Joi.string().required(),
    newPassword: Joi.string().required().min(6).max(100),
    confirmPassword: Joi.string().required().valid(Joi.ref('newPassword')),
  }),

  forgotPassword: Joi.object({
    email: Joi.string().required().email().lowercase(),
  }),

  resetPassword: Joi.object({
    token: Joi.string().required(),
    newPassword: Joi.string().required().min(6).max(100),
    confirmPassword: Joi.string().required().valid(Joi.ref('newPassword')),
  }),
};

/**
 * User Validation Schemas
 */
export const userValidation = {
  create: Joi.object({
    firstName: Joi.string().required().trim().min(2).max(50),
    lastName: Joi.string().required().trim().min(2).max(50),
    email: Joi.string().required().email().lowercase(),
    phone: Joi.string().required().pattern(/^[\d\s\-\+\(\)]{10,}$/),
    password: Joi.string().required().min(6).max(100),
    role: Joi.string().valid('user', 'agent', 'admin').default('user'),
    profileImage: Joi.string().uri().optional(),
    bio: Joi.string().max(500).optional(),
    address: Joi.string().max(200).optional(),
    city: Joi.string().max(50).optional(),
    state: Joi.string().max(50).optional(),
    zipcode: Joi.string().pattern(/^\d{5}(-\d{4})?$/).optional(),
  }),

  update: Joi.object({
    firstName: Joi.string().trim().min(2).max(50).optional(),
    lastName: Joi.string().trim().min(2).max(50).optional(),
    phone: Joi.string().pattern(/^[\d\s\-\+\(\)]{10,}$/).optional(),
    profileImage: Joi.string().uri().optional(),
    bio: Joi.string().max(500).optional(),
    address: Joi.string().max(200).optional(),
    city: Joi.string().max(50).optional(),
    state: Joi.string().max(50).optional(),
    zipcode: Joi.string().pattern(/^\d{5}(-\d{4})?$/).optional(),
  }),

  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    role: Joi.string().valid('user', 'agent', 'admin').optional(),
    search: Joi.string().optional(),
  }),
};

/**
 * Property Validation Schemas
 */
export const propertyValidation = {
  create: Joi.object({
    title: Joi.string().required().trim().min(5).max(200),
    description: Joi.string().required().min(10).max(5000),
    price: Joi.number().required().min(0),
    pricePerSqft: Joi.number().min(0).optional(),
    propertyType: Joi.string().required().valid('residential', 'commercial', 'land', 'industrial'),
    status: Joi.string().valid('available', 'sold', 'pending', 'rented').default('available'),
    address: Joi.string().required().trim().min(5).max(200),
    city: Joi.string().required().trim().min(2).max(50),
    state: Joi.string().required().trim().min(2).max(50),
    zipcode: Joi.string().required().pattern(/^\d{5}(-\d{4})?$/),
    latitude: Joi.number().min(-90).max(90).optional(),
    longitude: Joi.number().min(-180).max(180).optional(),
    bedrooms: Joi.number().min(0).optional(),
    bathrooms: Joi.number().min(0).optional(),
    squareFeet: Joi.number().min(0).optional(),
    yearBuilt: Joi.number().min(1800).max(new Date().getFullYear()).optional(),
    amenities: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        icon: Joi.string().optional(),
      })
    ).optional(),
    images: Joi.array().items(Joi.string().uri()).optional(),
  }),

  update: Joi.object({
    title: Joi.string().trim().min(5).max(200).optional(),
    description: Joi.string().min(10).max(5000).optional(),
    price: Joi.number().min(0).optional(),
    pricePerSqft: Joi.number().min(0).optional(),
    propertyType: Joi.string().valid('residential', 'commercial', 'land', 'industrial').optional(),
    status: Joi.string().valid('available', 'sold', 'pending', 'rented').optional(),
    address: Joi.string().trim().min(5).max(200).optional(),
    city: Joi.string().trim().min(2).max(50).optional(),
    state: Joi.string().trim().min(2).max(50).optional(),
    zipcode: Joi.string().pattern(/^\d{5}(-\d{4})?$/).optional(),
    latitude: Joi.number().min(-90).max(90).optional(),
    longitude: Joi.number().min(-180).max(180).optional(),
    bedrooms: Joi.number().min(0).optional(),
    bathrooms: Joi.number().min(0).optional(),
    squareFeet: Joi.number().min(0).optional(),
    yearBuilt: Joi.number().min(1800).max(new Date().getFullYear()).optional(),
    amenities: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        icon: Joi.string().optional(),
      })
    ).optional(),
    images: Joi.array().items(Joi.string().uri()).optional(),
  }),

  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    propertyType: Joi.string().valid('residential', 'commercial', 'land', 'industrial').optional(),
    status: Joi.string().valid('available', 'sold', 'pending', 'rented').optional(),
    city: Joi.string().optional(),
    minPrice: Joi.number().min(0).optional(),
    maxPrice: Joi.number().min(0).optional(),
    search: Joi.string().optional(),
  }),
};

/**
 * Review Validation Schemas
 */
export const reviewValidation = {
  create: Joi.object({
    propertyId: Joi.string().required(),
    rating: Joi.number().required().integer().min(1).max(5),
    comment: Joi.string().required().min(10).max(1000),
  }),

  update: Joi.object({
    rating: Joi.number().integer().min(1).max(5).optional(),
    comment: Joi.string().min(10).max(1000).optional(),
  }),
};

/**
 * Inquiry Validation Schemas
 */
export const inquiryValidation = {
  create: Joi.object({
    propertyId: Joi.string().required(),
    subject: Joi.string().required().min(5).max(200),
    message: Joi.string().required().min(10).max(2000),
  }),

  reply: Joi.object({
    message: Joi.string().required().min(5).max(2000),
  }),

  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    status: Joi.string().valid('pending', 'replied', 'closed').optional(),
  }),
};

/**
 * Lead Validation Schemas
 */
export const leadValidation = {
  create: Joi.object({
    firstName: Joi.string().required().trim().min(2).max(50),
    lastName: Joi.string().required().trim().min(2).max(50),
    email: Joi.string().required().email().lowercase(),
    phone: Joi.string().required().pattern(/^[\d\s\-\+\(\)]{10,}$/),
    propertyType: Joi.string().valid('residential', 'commercial', 'land', 'industrial').optional(),
    budget: Joi.object({
      min: Joi.number().min(0).optional(),
      max: Joi.number().min(0).optional(),
    }).optional(),
    city: Joi.string().optional(),
    message: Joi.string().max(1000).optional(),
    source: Joi.string().valid('website', 'email', 'phone', 'social', 'other').default('website'),
  }),

  update: Joi.object({
    propertyType: Joi.string().valid('residential', 'commercial', 'land', 'industrial').optional(),
    budget: Joi.object({
      min: Joi.number().min(0).optional(),
      max: Joi.number().min(0).optional(),
    }).optional(),
    city: Joi.string().optional(),
    message: Joi.string().max(1000).optional(),
    assignedAgentId: Joi.string().optional(),
    status: Joi.string().valid('new', 'contacted', 'qualified', 'negotiating', 'converted', 'lost').optional(),
    notes: Joi.string().max(1000).optional(),
  }),

  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    status: Joi.string().valid('new', 'contacted', 'qualified', 'negotiating', 'converted', 'lost').optional(),
    search: Joi.string().optional(),
  }),
};

/**
 * Booking Validation Schemas
 */
export const bookingValidation = {
  create: Joi.object({
    propertyId: Joi.string().required(),
    bookingDate: Joi.date().required().min('now'),
    bookingTime: Joi.string().required().pattern(/^([01]\d|2[0-3]):[0-5]\d$/),
    notes: Joi.string().max(500).optional(),
  }),

  update: Joi.object({
    bookingDate: Joi.date().min('now').optional(),
    bookingTime: Joi.string().pattern(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
    status: Joi.string().valid('pending', 'confirmed', 'completed', 'cancelled').optional(),
    notes: Joi.string().max(500).optional(),
  }),

  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    status: Joi.string().valid('pending', 'confirmed', 'completed', 'cancelled').optional(),
  }),
};

/**
 * Category Validation Schemas
 */
export const categoryValidation = {
  create: Joi.object({
    name: Joi.string().required().trim().min(2).max(100),
    description: Joi.string().max(500).optional(),
    icon: Joi.string().optional(),
  }),

  update: Joi.object({
    name: Joi.string().trim().min(2).max(100).optional(),
    description: Joi.string().max(500).optional(),
    icon: Joi.string().optional(),
    isActive: Joi.boolean().optional(),
  }),

  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    isActive: Joi.boolean().optional(),
  }),
};

/**
 * Pagination Validation
 */
export const paginationValidation = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
});

/**
 * ID Validation
 */
export const idValidation = Joi.object({
  id: Joi.string().required(),
});

export default {
  authValidation,
  userValidation,
  propertyValidation,
  reviewValidation,
  inquiryValidation,
  leadValidation,
  bookingValidation,
  categoryValidation,
  paginationValidation,
  idValidation,
};
