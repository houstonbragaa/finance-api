import validator from 'validator'
import { badRequest, notFound } from './http.js'

export const checkPasswordLength = (password) => password.length > 7

export const checkEmailIsValid = (email) => validator.isEmail(email)

//errors

export const passwordLengthMessage = () =>
  badRequest({ errorMessage: 'The password need have more then 7 chars!' })

export const emailIsInvalidMessage = () =>
  badRequest({ errorMessage: 'The email is not valid!' })

export const emailIsAlreadyExistsMessage = (email) =>
  badRequest({
    errorMessage: `The e-mail ${email} already in use error!`,
  })

export const userNotFoundMessage = () =>
  notFound({
    errorMessage: 'User not found!',
  })
