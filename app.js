import express from 'express'
import { PORT } from './config.js'
import { getMovies } from './ReadUtil.js'

const app = express()

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

app.get('/', (req, res) => {
  res.send('<a href="/showS">Hello World!</a>')
})

app.get("/calc/rect/6/:length/:width", (req, res) => {
  res.status(206).send(`The area of the rectangle is ${data.length} * ${data.width} is ${data.length * data.width}`)
})

app.get("/:type", (req, res) => {
  let type = req.params.type.toLowerCase();
  if (type != "movie" && type != "series")
    res.status(400).send({ "error": "Invalid URI" })
  getMovies(res, type);

})