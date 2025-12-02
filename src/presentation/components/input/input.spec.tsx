import React from 'react'
import { describe, test, expect, jest, beforeEach } from "@jest/globals";
import { fireEvent, render, RenderResult } from '@testing-library/react'
import Input from './input';
import faker from 'faker'

const makeSut = (fieldName: string): RenderResult => {
  return render(<Input name={fieldName}/>)
}

describe('Input Component', () => {
  let fieldName: string

  beforeEach(() => {
    fieldName = faker.database.column()
  })

  test('Should begin with readOnly', async () => {
    const { getByTestId } = makeSut(fieldName)
    const input = getByTestId(fieldName) as HTMLInputElement
    expect(input.readOnly).toBe(true)
  })

  test('Should remove readOnly on focus', async () => {
    const { getByTestId } = makeSut(fieldName)
    const input = getByTestId(fieldName) as HTMLInputElement
    fireEvent.focus(input)
    expect(input.readOnly).toBe(false)
  })  
})