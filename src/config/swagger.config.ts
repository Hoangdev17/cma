import swaggerJSDoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Class Management Classroom API',
      version: '1.0.0',
      description: 'API documentation for Class Management System with Firebase and Twilio integration'
    },
    servers: [
      {
        url:
          process.env.NODE_ENV === 'production'
            ? 'https://your-production-url.com'
            : `http://localhost:${process.env.PORT || 3000}`,
        description: process.env.NODE_ENV === 'production' ? 'Production server' : 'Development server'
      }
    ]
  },
  apis: ['./src/routes/*.ts', './src/index.ts']
}

const specs = swaggerJSDoc(options)

export const setupSwagger = (app: any): void => {
  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(specs, {
      explorer: true,
      customSiteTitle: 'Class Management API Docs'
    })
  )

  console.log('� Swagger UI available at /api-docs')
}
