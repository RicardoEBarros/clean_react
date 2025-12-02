import React from 'react'
import { describe, test, expect, jest } from "@jest/globals";
import { render } from '@testing-library/react'
import Input from './input';

describe('Input Component', () => {
  test('Should begin with readOnly', async () => {
    const { getByTestId } = render(<Input name='field'/>)
    const input = getByTestId('field') as HTMLInputElement
    expect(input.readOnly).toBe(true)
  })
})