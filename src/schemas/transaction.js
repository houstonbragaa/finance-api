import z from 'zod'
import validator from 'validator'

export const createTransactionSchema = z.object({
  user_id: z.uuid({
    error: 'Id is invalid!',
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
    .min(1, {
      error: 'Amount need have more than 0',
    })
    .refine((value) => {
      return validator.isCurrency(value.toFixed(2), {
        digits_after_decimal: [2],
        allow_negatives: false,
        decimal_separator: '.',
      })
    }),
  date: z.date({
    error: (issue) => (issue.input === undefined ? 'Required' : 'Invalid date'),
  }),
  type: z.enum(['EARNING', 'EXPENSE', 'INVESTMENT'], {
    error: 'type need to be Earning, Expense or Investment',
  }),
})
