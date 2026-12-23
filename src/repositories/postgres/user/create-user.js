import { prisma } from '../../../../prisma/prisma.js'

export class CreateUserRepository {
  async execute(params) {
    const user = await prisma.user.create({
      data: {
        id: params.id,
        first_name: params.first_name,
        last_name: params.last_name,
        email: params.email,
        password: params.password,
      },
    })

    return user
  }
}
