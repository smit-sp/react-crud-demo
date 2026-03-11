const jsonServer = require("json-server")
const express = require("express")

const server = jsonServer.create()
const router = jsonServer.router("db.json")
const middlewares = jsonServer.defaults()

server.use(express.json({ limit: "10mb" }))
server.use(express.urlencoded({ limit: "10mb", extended: true }))

server.use(middlewares)
server.use(router)

server.listen(8080, () => {
console.log("JSON Server is running on port 8080")
})