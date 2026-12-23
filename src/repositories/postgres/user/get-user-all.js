import { prisma } from '../../../../prisma/prisma.js'

export class GetUserAllRepository {
  async execute() {
    return await prisma.user.findMany({})
  }
}
