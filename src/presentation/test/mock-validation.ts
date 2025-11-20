import { Validation } from "../protocols/validation"

export class ValidationStub implements Validation {
  errorMessage: string | null = ''
  
  validate(fieldName: string, fieldValue: any): string | null {
    return this.errorMessage
  }
  
} 