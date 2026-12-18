import { ZodError } from 'zod'
import { createTransactionSchema } from '../../schemas/index.js'
import {
  badRequest,
  internalServerError,
  successCreate,
} from '../helpers/http.js'

export class CreateTransactionController {
  constructor(createTransactionService) {
    this.createTransactionService = createTransactionService
  }

  async execute(httpRequest) {
    try {
      const params = httpRequest.body

      await createTransactionSchema.parseAsync(params)

      const type = params.type

      const transaction = await this.createTransactionService.execute({
        ...params,
        type,
      })
      console.log('transação criada')
      console.log(transaction)
      return successCreate(transaction)
    } catch (error) {
      if (error instanceof ZodError) {
        return badRequest({
          errorMessage: error.issues[0].message,
        })
      }

      console.error(error)
      return internalServerError()
    }
  }
}
