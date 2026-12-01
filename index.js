import 'dotenv/config'
import express from 'express'
import {
  makeCreateUserController,
  makeDeleteUserController,
  makeGetUserBalanceController,
  makeGetUserByIdController,
  makeGetUsersController,
  makeUpdateController,
} from './src/factories/controllers/user.js'
import {
  makeCreateTransactionController,
  makeDeleteTransactionController,
  makeGetTransactionsByUserId,
  makeUpdateTransactionController,
} from './src/factories/controllers/transaction.js'

const app = express() //crio um servidor com express

app.use(express.json())

app.post('/api/users', async (req, res) => {
  const controller = makeCreateUserController()

  const { statusCode, body } = await controller.execute(req)
  res.status(statusCode).send(body)
})

app.get('/api/users/:userId', async (req, res) => {
  const controller = makeGetUserByIdController()

  const { statusCode, body } = await controller.execute(req)
  res.status(statusCode).send(body)
})

app.get('/api/users/:userId/balance', async (req, res) => {
  const controller = makeGetUserBalanceController()

  const { statusCode, body } = await controller.execute(req)
  res.status(statusCode).send(body)
})

app.patch('/api/users/:userId', async (req, res) => {
  const controller = makeUpdateController()

  const { statusCode, body } = await controller.execute(req)
  res.status(statusCode).send(body)
})

app.get('/api/users', async (req, res) => {
  const controller = makeGetUsersController()

  const { statusCode, body } = await controller.execute(req)
  res.status(statusCode).send(body)
})

app.delete('/api/users/:userId', async (req, res) => {
  const controller = makeDeleteUserController()

  const { statusCode, body } = await controller.execute(req)
  res.status(statusCode).send(body)
})

//transactions

app.post('/api/transactions', async (req, res) => {
  const controller = makeCreateTransactionController()

  const { statusCode, body } = await controller.execute(req)

  res.status(statusCode).send(body)
})

app.get('/api/transactions', async (req, res) => {
  const controller = makeGetTransactionsByUserId()

  const { statusCode, body } = await controller.execute(req)

  res.status(statusCode).send(body)
})

app.patch('/api/transactions/:transactionId', async (req, res) => {
  const controller = makeUpdateTransactionController()

  const { statusCode, body } = await controller.execute(req)

  res.status(statusCode).send(body)
})

app.delete('/api/transactions/:transactionId', async (req, res) => {
  const controller = makeDeleteTransactionController()

  const { statusCode, body } = await controller.execute(req)

  res.status(statusCode).send(body)
})

//aplicação disponível na porta 8080
app.listen(process.env.EXPRESS_PORT, () => {
  console.log(`Servidor rodando na porta ${process.env.EXPRESS_PORT}`)
})
