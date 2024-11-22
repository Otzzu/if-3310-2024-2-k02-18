import { serve } from '@hono/node-server'
import { swaggerUI } from '@hono/swagger-ui'
import { OpenAPIHono } from '@hono/zod-openapi'

const app = new OpenAPIHono()

app.doc("/doc", {
  openapi: "3.1.0",
  info: {
      version: "1.0.0",
      title: "Tubes 2 WBD API",
  },
});

app.get('/swagger', swaggerUI({ url: '/doc' }))

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

const port = 3000
console.log(`Server is running on http://localhost:${port}`)

serve({
  fetch: app.fetch,
  port
})
