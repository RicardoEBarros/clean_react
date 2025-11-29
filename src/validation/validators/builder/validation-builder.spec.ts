import { describe, test, expect, beforeEach } from '@jest/globals'
import { EmailValidation, MinLengthValidation, RequiredFieldValidation } from '@/validation/validators'
import { ValidationBuilder as sut } from './validation-builder'
import faker from 'faker'

describe('ValidationBuilder', () => {

  let fieldName: string
  let minLength: number

  beforeEach(() => {
    minLength = faker.random.number()
    fieldName = faker.database.column()
  })

  test('Should return RequiredFieldValidation', () => {
    const validations = sut.field(fieldName).required().build()
    expect(validations).toEqual([new RequiredFieldValidation(fieldName)])
  })

  test('Should return EmailValidation', () => {
    const validations = sut.field(fieldName).email().build()
    expect(validations).toEqual([new EmailValidation(fieldName)])
  })  

  test('Should return MinLengthValidation', () => {
    const validations = sut.field(fieldName).min(minLength).build()
    expect(validations).toEqual([new MinLengthValidation(fieldName, minLength)])
  })  

  test('Should return a list of validations', () => {
    const validations = sut.field(fieldName).required().email().min(minLength).build()
    expect(validations).toEqual([
      new RequiredFieldValidation(fieldName),
      new EmailValidation(fieldName),
      new MinLengthValidation(fieldName, minLength)
    ])
  })  
})
