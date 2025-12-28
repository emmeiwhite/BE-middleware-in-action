//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming

import express from 'express'
import path from 'path'

const app = express()

import { fileURLToPath } from 'url'

// Convert file URL → file path
const __filename = fileURLToPath(import.meta.url)
// Get directory name
const __dirname = path.dirname(__filename)

app.get('/', (req, res) => {
  app.use(express.static(path.join(__dirname, 'public')))
})

const port = 3000

app.listen(port, () => {
  console.log(`listening on port: ${port}`)
})
