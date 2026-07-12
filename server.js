import jsonServer from 'json-server'
import cors from 'cors'

const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()

// Explicit CORS — allows requests from the Vite dev server (localhost:5173)
server.use(
  cors({
    origin: true,
    credentials: true,
  })
)

server.use(middlewares)
server.use(router)

const PORT = 5050
server.listen(PORT, () => {
  console.log(`Mock API running at http://localhost:${PORT}`)
})