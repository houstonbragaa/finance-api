import { ZodError } from 'zod'
import { EmailAlreadyInUseError } from '../../errors/user.js'
import { updateUserSchema } from '../../schemas/user.js'
import {
  badRequest,
  checkIdIsValid,
  emailIsAlreadyExistsMessage,
  idIsIvalidMessage,
  internalServerError,
  ok,
} from '../helpers/index.js'

export class UpdateUserController {
  constructor(UpdateUserService) {
    this.UpdateUserService = UpdateUserService
  }

  async execute(httpRequest) {
    try {
      const params = httpRequest.body

      const userId = httpRequest.params.userId
      const idIsValid = checkIdIsValid(userId)

      if (!idIsValid) {
        return idIsIvalidMessage()
      }

      await updateUserSchema.parseAsync(params)

      const updatedUser = await this.UpdateUserService.execute(userId, params)

      return ok(updatedUser)
    } catch (error) {
      if (error instanceof ZodError) {
        return badRequest({ errorMessage: error.issues[0].message })
      }

      if (error instanceof EmailAlreadyInUseError) {
        return emailIsAlreadyExistsMessage()
      }
      console.log(error)
      return internalServerError()
    }
  }
}
