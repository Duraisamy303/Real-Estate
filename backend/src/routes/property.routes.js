import express from 'express';
import authMiddleware from '../middleware/auth.middleware.js';
import * as propertyController from '../controllers/property.controller.js';

const router = express.Router();

// Public routes
router.get('/', propertyController.getAllProperties);
router.get('/:id', propertyController.getPropertyById);

// Protected routes
router.post('/', authMiddleware, propertyController.createProperty);
router.put('/:id', authMiddleware, propertyController.updateProperty);
router.delete('/:id', authMiddleware, propertyController.deleteProperty);

export default router;
