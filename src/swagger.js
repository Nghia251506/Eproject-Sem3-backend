const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'IKAO Web API',
      version: '1.0.0',
      description: 'API documentation for IKAO Web Backend',
    },
    servers: [
      {
        url: 'http://localhost:4000/v1/api',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{
      bearerAuth: [],
    }],
  },
  apis: ['./src/routes/*.js'], // paths to files containing annotations
};

const specs = swaggerJsdoc(options);

module.exports = specs;
