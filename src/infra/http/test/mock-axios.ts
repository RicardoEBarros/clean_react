import { jest } from '@jest/globals'
import { mockPostAxiosResult } from './mock-post-axios-result'
import axios from "axios"

export const mockAxios = (): jest.Mocked<typeof axios> => {
  const mockedAxios = axios as jest.Mocked<typeof axios>
  mockedAxios.post.mockResolvedValue(mockPostAxiosResult)
  return mockedAxios
}

