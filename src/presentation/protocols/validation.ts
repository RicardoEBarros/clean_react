export interface Validation {
  validate(fieldName: string, fieldValue: any): string | null
}