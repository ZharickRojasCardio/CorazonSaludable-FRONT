export interface IAdministrator {
  id: string;
  name: string;
  email: string;
  status: boolean;
}

export interface IDoctor {
  id: string;
  name: string;
  email: string;
  speciality: string;
  status: boolean;
}

export type Specialty = {
  value: string;
};
