import { helperPostgres } from '../../../db/postgres/helpers.js'

export class GetUserBalanceRepository {
  async execute(userId) {
    const balance = await helperPostgres.query(
      `
      SELECT * FROM get_user_balance($1)
    `,
      [userId],
    )

    return {
      userId,
      ...balance[0],
    }
  }
}
