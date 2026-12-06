// express.js - creates the Express app, adds middleware, and mounts the API routes
import express from 'express'
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import compress from 'compression'
import cors from 'cors'
import helmet from 'helmet'
import authRoutes from './routes/auth.routes.js'
import bookRoutes from './routes/book.routes.js'
import userRoutes from './routes/user.routes.js'

const app = express()
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(compress())
app.use(helmet())
app.use(cors())

// Mount the sign in / sign out routes, the book routes, and the user routes
app.use('/', authRoutes)
app.use('/', bookRoutes)
app.use('/', userRoutes)

export default app