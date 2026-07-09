import { Entity } from "@/domain/base/entity";
import { EditDoctorDTO } from "../dtos/editDoctor.dto";

export class Doctor extends Entity {
  private name: string;
  private email: string;
  private speciality: string;
  private status: boolean;

  constructor(
    id: string,
    name: string,
    email: string,
    speciality: string,
    status: boolean
  ) {
    super(id);
    this.name = name;
    this.email = email;
    this.speciality = speciality;
    this.status = status;
  }

  public getFormObject(): EditDoctorDTO {
    return {
      name: this.name,
      email: this.email,
      speciality: this.speciality,
    };
  }

  public getName(): string {
    return this.name;
  }

  public getEmail(): string {
    return this.email;
  }

  public getSpeciality(): string {
    return this.speciality;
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

  public setSpeciality(speciality: string): void {
    this.speciality = speciality;
  }

  public setStatus(status: boolean): void {
    this.status = status;
  }
}
