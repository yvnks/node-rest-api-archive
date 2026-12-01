import express from 'express'

const app = express()

/* register a HTTP verb */
app.get('/health', doOnIncoming)

function doOnIncoming(req, res) {
  res.json({
    msg: 'hello',
  })
}

export default app
