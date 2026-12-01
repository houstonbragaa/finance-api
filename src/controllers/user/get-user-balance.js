import { UserNotFoundError } from '../../errors/user.js'
import {
  checkIdIsValid,
  idIsIvalidMessage,
  internalServerError,
  notFound,
  ok,
} from '../helpers/index.js'

export class GetUserBalanceController {
  constructor(getUserBalanceService) {
    this.getUserBalanceService = getUserBalanceService
  }

  async execute(httpRequest) {
    try {
      const userId = httpRequest.params.userId
      const idIsValid = checkIdIsValid(userId)
      if (!idIsValid) {
        return idIsIvalidMessage()
      }
      const balance = await this.getUserBalanceService.execute({ userId })
      return ok(balance)
    } catch (error) {
      console.error(error)
      if (error instanceof UserNotFoundError) {
        return notFound({ errorMessage: error.message })
      }
      return internalServerError()
    }
  }
}
