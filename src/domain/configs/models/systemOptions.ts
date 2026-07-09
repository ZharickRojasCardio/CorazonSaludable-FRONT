import { Entity } from "@/domain/base/entity";
import { EditSystemOptionDTO } from "../dtos/editSystemOption.dto";

export class SystemOption extends Entity {
  private key: string;
  private value: string;

  constructor(id: string, key: string, value: string) {
    super(id);
    this.key = key;
    this.value = value;
  }

  public getFormObject(): EditSystemOptionDTO {
    return {
      value: this.value,
    };
  }

  public getKey(): string {
    return this.key;
  }

  public getValue(): string {
    return this.value;
  }

  public setValue(value: string): void {
    this.value = value;
  }
}
