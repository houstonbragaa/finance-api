import { ZodError } from 'zod'
import { EmailAlreadyInUseError } from '../../errors/user.js'
import { createUserSchema } from '../../schemas/index.js'

import {
  internalServerError,
  successCreate,
  emailIsAlreadyExistsMessage,
  badRequest,
} from '../helpers/index.js'

export class CreateUserController {
  constructor(createUserService, getUserByEmailRepository) {
    this.createUserService = createUserService
    this.getUserByEmailRepository = getUserByEmailRepository
  }

  async execute(httpRequest) {
    try {
      const params = httpRequest.body

      //zod
      await createUserSchema.parseAsync(params)
      //zod

      const emailAlreadyExists = await this.getUserByEmailRepository.execute(
        params.email,
      )
      if (emailAlreadyExists) return emailIsAlreadyExistsMessage(params.email)

      //chamar o service (use-case)
      const createdUser = await this.createUserService.execute(params)
      return successCreate(createdUser)
    } catch (error) {
      //zod
      if (error instanceof ZodError) {
        return badRequest({
          errorMessage: error.issues[0].message,
        })
      }
      //zod

      if (error instanceof EmailAlreadyInUseError) {
        return emailIsAlreadyExistsMessage()
      }
      console.log(error)
      return internalServerError()
    }
  }
}
