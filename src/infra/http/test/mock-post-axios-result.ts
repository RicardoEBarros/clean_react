import faker from 'faker'

export const mockPostAxiosResult = ({
  data: faker.random.objectElement(),
  status: faker.random.number(),
  statusText: faker.random.word(),
  config: { url: faker.internet.url() },
  headers: { 'X-PTO': faker.random.word() }
})