import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Postman Collection Generator
 * Automatically generates Postman collection from routes and controllers
 */

// Route configurations with descriptions and methods
const routeConfigs = {
  auth: {
    path: 'api/auth',
    folder: 'Authentication',
    endpoints: [
      {
        name: 'Register User',
        method: 'POST',
        path: '/register',
        auth: false,
        body: {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@example.com',
          phone: '123-456-7890',
          password: 'SecurePass123!',
          role: 'user',
        },
      },
      {
        name: 'Login',
        method: 'POST',
        path: '/login',
        auth: false,
        body: {
          email: 'john@example.com',
          password: 'SecurePass123!',
        },
      },
      {
        name: 'Get Current User',
        method: 'GET',
        path: '/me',
        auth: true,
      },
      {
        name: 'Change Password',
        method: 'POST',
        path: '/change-password',
        auth: true,
        body: {
          oldPassword: 'SecurePass123!',
          newPassword: 'NewSecurePass123!',
          confirmPassword: 'NewSecurePass123!',
        },
      },
      {
        name: 'Forgot Password',
        method: 'POST',
        path: '/forgot-password',
        auth: false,
        body: {
          email: 'john@example.com',
        },
      },
      {
        name: 'Logout',
        method: 'POST',
        path: '/logout',
        auth: true,
      },
    ],
  },
  user: {
    path: 'api/users',
    folder: 'Users',
    endpoints: [
      {
        name: 'Get All Users',
        method: 'GET',
        path: '',
        auth: true,
        query: { page: '1', limit: '10' },
      },
      {
        name: 'Get User by ID',
        method: 'GET',
        path: '/:id',
        auth: true,
      },
      {
        name: 'Create User',
        method: 'POST',
        path: '',
        auth: true,
        body: {
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'jane@example.com',
          phone: '123-456-7891',
          password: 'SecurePass123!',
          role: 'agent',
        },
      },
      {
        name: 'Update User',
        method: 'PUT',
        path: '/:id',
        auth: true,
        body: {
          firstName: 'John',
          lastName: 'Updated',
          phone: '123-456-7892',
          bio: 'Real estate agent',
          city: 'New York',
          state: 'NY',
          zipcode: '10001',
        },
      },
      {
        name: 'Delete User',
        method: 'DELETE',
        path: '/:id',
        auth: true,
      },
    ],
  },
  property: {
    path: 'api/properties',
    folder: 'Properties',
    endpoints: [
      {
        name: 'Get All Properties',
        method: 'GET',
        path: '',
        auth: false,
        query: { page: '1', limit: '10', propertyType: 'residential' },
      },
      {
        name: 'Get Property by ID',
        method: 'GET',
        path: '/:id',
        auth: false,
      },
      {
        name: 'Create Property',
        method: 'POST',
        path: '',
        auth: true,
        body: {
          title: 'Beautiful Modern House',
          description: 'Spacious 3-bedroom house with modern amenities',
          price: 500000,
          pricePerSqft: 300,
          propertyType: 'residential',
          status: 'available',
          address: '123 Main Street',
          city: 'New York',
          state: 'NY',
          zipcode: '10001',
          latitude: 40.7128,
          longitude: -74.006,
          bedrooms: 3,
          bathrooms: 2,
          squareFeet: 1500,
          yearBuilt: 2020,
          amenities: [
            { name: 'Swimming Pool', icon: 'pool' },
            { name: 'Garage', icon: 'garage' },
          ],
          images: [],
        },
      },
      {
        name: 'Update Property',
        method: 'PUT',
        path: '/:id',
        auth: true,
        body: {
          price: 450000,
          status: 'pending',
          description: 'Updated property description',
        },
      },
      {
        name: 'Delete Property',
        method: 'DELETE',
        path: '/:id',
        auth: true,
      },
    ],
  },
};

/**
 * Create request object for Postman
 */
function createPostmanRequest(endpoint, baseUrl) {
  const url = `${baseUrl}/${endpoint.path}`;
  const request = {
    method: endpoint.method,
    header: [
      {
        key: 'Content-Type',
        value: 'application/json',
      },
    ],
    url: {
      raw: url,
      host: ['{{BASE_URL}}'],
      path: url.replace('{{BASE_URL}}/', '').split('/'),
    },
  };

  // Add Authorization header for protected routes
  if (endpoint.auth) {
    request.header.push({
      key: 'Authorization',
      value: 'Bearer {{TOKEN}}',
    });
  }

  // Add body for POST/PUT requests
  if ((endpoint.method === 'POST' || endpoint.method === 'PUT') && endpoint.body) {
    request.body = {
      mode: 'raw',
      raw: JSON.stringify(endpoint.body, null, 2),
    };
  }

  // Add query parameters
  if (endpoint.query) {
    request.url.query = Object.entries(endpoint.query).map(([key, value]) => ({
      key,
      value,
    }));
  }

  return request;
}

/**
 * Create folder item
 */
function createFolderItem(routeConfig) {
  const baseUrl = `{{BASE_URL}}/${routeConfig.path}`;

  return {
    name: routeConfig.folder,
    item: routeConfig.endpoints.map((endpoint) => ({
      name: endpoint.name,
      request: createPostmanRequest(
        {
          ...endpoint,
          path: `${baseUrl}${endpoint.path}`,
        },
        ''
      ),
    })),
  };
}

/**
 * Generate Postman Collection
 */
function generatePostmanCollection() {
  const items = Object.values(routeConfigs).map(createFolderItem);

  // Add Health Check endpoint
  items.push({
    name: 'Health Check',
    item: [
      {
        name: 'Server Health Status',
        request: {
          method: 'GET',
          header: [],
          url: {
            raw: '{{BASE_URL}}/api/health',
            host: ['{{BASE_URL}}'],
            path: ['api', 'health'],
          },
        },
      },
    ],
  });

  const collection = {
    info: {
      _postman_id: 'kahe-web-backend',
      name: 'KAHE Web Backend API',
      description: 'API collection for KAHE Web Backend - Real Estate Management System',
      schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
    },
    item: items,
    variable: [
      {
        key: 'BASE_URL',
        value: 'http://localhost:5000',
        type: 'string',
      },
      {
        key: 'TOKEN',
        value: '',
        type: 'string',
      },
    ],
  };

  return collection;
}

/**
 * Save collection to file
 */
function saveCollection(collection, outputPath) {
  try {
    fs.writeFileSync(outputPath, JSON.stringify(collection, null, 2));
    console.log(`✓ Postman collection generated: ${outputPath}`);
  } catch (error) {
    console.error(`✗ Error saving collection: ${error.message}`);
  }
}

/**
 * Main function
 */
function main() {
  const collection = generatePostmanCollection();
  const outputPath = path.join(__dirname, '..', '..', 'KAHE-Web-Backend.postman_collection.json');

  saveCollection(collection, outputPath);
}

main();

export { generatePostmanCollection, saveCollection };
