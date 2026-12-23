import { prisma } from '../../../../prisma/prisma.js'

export class UpdateUserRepository {
  async execute(userId, params) {
    return await prisma.user.update({
      where: {
        id: userId,
      },
      data: params,
    })
  }
}
