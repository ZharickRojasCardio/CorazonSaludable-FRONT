import { Entity } from "@/domain/base/entity";
import { EditAdministratorDTO } from "../dtos/editAdministrator.dto";

export class Administrator extends Entity {
  private name: string;
  private email: string;
  private status: boolean;

  constructor(id: string, name: string, email: string, status: boolean) {
    super(id);
    this.name = name;
    this.email = email;
    this.status = status;
  }

  public getFormObject(): EditAdministratorDTO {
    return {
      name: this.name,
      email: this.email,
    };
  }

  public getName(): string {
    return this.name;
  }

  public getEmail(): string {
    return this.email;
  }

  public getStatus(): boolean {
    return this.status;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public setEmail(email: string): void {
    this.email = email;
  }

  public setStatus(status: boolean): void {
    this.status = status;
  }
}
