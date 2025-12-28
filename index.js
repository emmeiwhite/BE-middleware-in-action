//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming

import express from 'express'
import path from 'path'

const app = express()

app.use(express.urlencoded({ extended: true })) // handle form data

import { fileURLToPath } from 'url'

// Middleware to check password
const checkPassword = (req, res, next) => {
  const { password } = req.body

  if (password === 'ILoveProgramming') {
    next() // allow request to continue
  } else {
    // res.sendFile(path.join(__dirname, 'public', '/index.html'))
    res.redirect('/')
  }
}
// Convert file URL → file path
const __filename = fileURLToPath(import.meta.url)
// Get directory name
const __dirname = path.dirname(__filename)

app.use(express.static(path.join(__dirname, 'public')))

app.post('/check', checkPassword, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'secret.html'))
})

const port = 3000

app.listen(port, () => {
  console.log(`listening on port: ${port}`)
})
