import { Validation } from "../protocols/validation"

export class ValidationSpy implements Validation {
  fieldName?: string
  fieldValue?: any
  errorMessage: string = ''
  
  validate(fieldName: string, fieldValue: any): string {
    this.fieldName = fieldName
    this.fieldValue = fieldValue
    return this.errorMessage
  }
  
} 