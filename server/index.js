import express from 'express'
import helmet from 'helmet'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const app = express()
const port = Number(process.env.PORT || 3001)

app.disable('x-powered-by')
app.use(helmet({ contentSecurityPolicy: false }))
app.use(express.static(path.join(root, 'dist'), { maxAge: '1h', index: false }))
app.get('*', (_req, res) => res.sendFile(path.join(root, 'dist', 'index.html')))

app.listen(port, () => console.log(`Markobydet Crypto landing: listening on ${port}`))
