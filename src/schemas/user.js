import z from 'zod'

export const createUserSchema = z.object({
  first_name: z
    .string({
      error: 'firstname is required',
    })
    .trim()
    .min(1, {
      error: 'firstname is required',
    }),

  last_name: z
    .string({
      error: 'lastname is required',
    })
    .trim()
    .min(1, {
      error: 'lastname is required',
    }),

  email: z
    .email({
      error: 'email is invalid',
    })
    .trim(),

  password: z
    .string({
      error: 'password is required',
    })
    .trim()
    .min(8, {
      error: 'password need have more than 7 caracters',
    }),
})

export const updateUserSchema = z.strictObject(
  createUserSchema.partial().shape,
  {
    error: (issue) => {
      if (issue.code === 'unrecognized_keys') {
        return 'Field Not Found'
      }
      return undefined
    },
  },
)
