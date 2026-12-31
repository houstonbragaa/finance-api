import { CreateUserController } from './create-user.js'

describe('Create user controller', () => {
  class CreateUserServiceStub {
    execute(user) {
      return user
    }
  }

  test('should show code 201 to creating a user', async () => {
    //arrange
    const createUserServiceStub = new CreateUserServiceStub()
    const getUserByEmailRepositoryStub = { execute: async () => null }
    const createUserController = new CreateUserController(
      createUserServiceStub,
      getUserByEmailRepositoryStub,
    )

    const httpRequest = {
      body: {
        first_name: 'Houston',
        last_name: 'Braga',
        email: 'houstonnn@gmail.com',
        password: '12345678',
      },
    }

    //act
    const result = await createUserController.execute(httpRequest)

    expect(result.statusCode).toBe(201)
    expect(result.body).toBe(httpRequest.body)
  })
})
