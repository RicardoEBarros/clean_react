import { describe, test, expect, jest } from "@jest/globals";
import { AxiosHttpClient } from "./axios-http-client";
import { mockAxios, mockPostAxiosResult } from "../test";
import { mockPostRequest } from "@/data/test/mock-http-post";
import axios from "axios";

jest.mock('axios')

type SutTypes = {
  sut: AxiosHttpClient
  mockedAxios: jest.Mocked<typeof axios>
}

const makeSut = (): SutTypes => {
  const sut = new AxiosHttpClient()
  const mockedAxios = mockAxios()
  return {
    sut, 
    mockedAxios
  }
}

describe('AxiosHttpClient', () => {
  test('Should call axios with correct values', async () => {
    const request = mockPostRequest()
    const { sut, mockedAxios } = makeSut()
    await sut.post(request)
    expect(mockedAxios.post).toHaveBeenCalledWith(request.url, request.body)
  })

  test('Should return the correct statusCode and body', async () => {
    const { sut } = makeSut()
    const httpResponse = await sut.post(mockPostRequest())
    expect(httpResponse).toEqual({
      statusCode: mockPostAxiosResult.status,
      body: mockPostAxiosResult.data
    })
  })  
  
})