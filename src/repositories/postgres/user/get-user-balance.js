import { Prisma } from '@prisma/client'
import { prisma } from '../../../../prisma/prisma.js'

export class GetUserBalanceRepository {
  async execute(userId) {
    const sumByType = async (type) => {
      const result = await prisma.transaction.aggregate({
        where: {
          user_id: userId,
          type,
        },
        _sum: {
          amount: true,
        },
      })

      return result._sum.amount ?? new Prisma.Decimal(0)
    }

    const [earnings, expenses, investments] = await Promise.all([
      sumByType('EARNING'),
      sumByType('EXPENSE'),
      sumByType('INVESTMENT'),
    ])

    const balance = earnings.minus(expenses).minus(investments)

    return {
      earnings,
      expenses,
      investments,
      balance,
    }
  }
}
