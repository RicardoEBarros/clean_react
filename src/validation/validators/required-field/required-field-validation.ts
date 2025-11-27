import { FieldValidation } from "@/validation/protocols/field-validation";
import { RequiredFieldError } from "@/validation/protocols/errors";

export class RequiredFieldValidation implements FieldValidation {
  constructor(readonly field: string) {}

  validate(value: any): Error | null {
    return value ? null : new RequiredFieldError()
  }
}