import { FieldValidation } from "@/validation/protocols/field-validation";
import { RequiredFieldError } from "../protocols/errors";

export class RequiredFieldValidation implements FieldValidation {
  constructor(readonly field: string) {}

  validate(fieldValue: any): Error {
    return new RequiredFieldError()
  }
}