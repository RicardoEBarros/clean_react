import React from 'react'
import { describe, test, expect, jest } from "@jest/globals";
import { render, RenderResult } from '@testing-library/react'
import Input from './input';

const makeSut = (): RenderResult => {
  return render(<Input name='field'/>)
}

describe('Input Component', () => {
  test('Should begin with readOnly', async () => {
    const { getByTestId } = makeSut()
    const input = getByTestId('field') as HTMLInputElement
    expect(input.readOnly).toBe(true)
  })
})