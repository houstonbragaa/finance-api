import { prisma } from '../../../../prisma/prisma.js'

export class CreateTransactionRepository {
  async execute(params) {
    const transaction = await prisma.transaction.create({
      data: {
        id: params.id,
        user_id: params.user_id,
        name: params.name,
        amount: params.amount,
        date: params.date,
        type: params.type,
      },
    })

    return transaction
  }
}
