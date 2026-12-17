import z from 'zod'
import validator from 'validator'

export const createTransactionSchema = z.object({
  user_id: z.uuid({
    error: 'id is invalid!',
  }),
  name: z
    .string({
      error: 'name is required',
    })
    .trim()
    .min(1, {
      error: 'name is required',
    }),
  amount: z
    .number({
      error: 'amount is required',
    })
    .positive({
      error: 'the value need to be positive',
    })
    .refine((value) => {
      return validator.isCurrency(value.toFixed(2), {
        digits_after_decimal: [2],
        allow_negatives: false,
        decimal_separator: '.',
      })
    }),
  date: z.iso.datetime({
    error: 'date is not valid!',
    offset: true,
  }),
  type: z.enum(['EARNING', 'EXPENSE', 'INVESTMENT'], {
    error: 'type need to be Earning, Expense or Investment',
  }),
})
