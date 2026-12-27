import { prisma } from '../../../../prisma/prisma.js'

export class UpdateTransactionRepository {
  async execute(transactionId, params) {
    return await prisma.transaction.update({
      where: {
        id: transactionId,
      },
      data: params,
    })
  }
}
