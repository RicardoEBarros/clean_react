import { Validation } from "../protocols/validation"

export class ValidationStub implements Validation {
  errorMessage: string = ''
  
  validate(fieldName: string, fieldValue: any): string {
    return this.errorMessage
  }
  
} 