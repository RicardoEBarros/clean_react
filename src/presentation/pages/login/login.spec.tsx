import React from 'react'
import { cleanup, fireEvent, render, RenderResult } from '@testing-library/react'
import { describe, test, expect, afterEach } from '@jest/globals'
import Login from './login';
import { Validation } from '@/presentation/protocols/validation';

class ValidationSpy implements Validation {
  input?: object
  errorMessage: string = ''
  
  validate(input: object): string {
    this.input = input
    return this.errorMessage
  }
  
} 

type SutTypes = {
  sut: RenderResult
  validationSpy: ValidationSpy
}

const makeSut = (): SutTypes => {
  const validationSpy = new ValidationSpy()
  const sut = render(<Login validation={validationSpy} />)
  return {
    sut,
    validationSpy
  }
}

describe('Login Component', () => {

  afterEach(cleanup)

  test('Should start with initial state', () => {
    const { sut } = makeSut()
    const spinner = sut.getByTestId('error-wrap')
    expect(spinner.childElementCount).toBe(0);
    const submitButton = sut.getByTestId('submit') as HTMLButtonElement
    expect(submitButton.disabled).toBe(true)
    const emailStatus = sut.getByTestId('email-status')   
    expect(emailStatus.title).toBe('Campo obrigatório')
    expect(emailStatus.textContent).toBe('🔴')
    const passwordStatus = sut.getByTestId('password-status')   
    expect(passwordStatus.title).toBe('Campo obrigatório')  
    expect(passwordStatus.textContent).toBe('🔴')      
  });

  test('Should call Validation with correct email', () => {
    const { sut, validationSpy } = makeSut()
    const emailInput = sut.getByTestId('email')
    fireEvent.input(emailInput, { target: { value: 'any_email' } })
    expect(validationSpy.input).toEqual({ email: 'any_email' })
  })  

  test('Should call Validation with correct password', () => {
    const { sut, validationSpy } = makeSut()
    const passwordInput = sut.getByTestId('password')
    fireEvent.input(passwordInput, { target: { value: 'any_password' } })
    expect(validationSpy.input).toEqual({ password: 'any_password' })
  })    
})
