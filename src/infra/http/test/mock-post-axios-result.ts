import faker from 'faker'

export const mockPostAxiosResult = ({
  data: faker.random.objectElement(),
  status: faker.random.number()
})