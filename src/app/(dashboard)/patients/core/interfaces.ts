export interface IPatientsSearch {
  items: IPatientByDoctor[];
  meta: IMeta;
}

export interface IPatientByDoctor {
  id: string;
  createdAt: string;
  updatedAt: string;
  patient: IPatient;
}

export interface IPatient {
  id: string;
  name: string;
  status: boolean;
  email: string;
  birthday: string;
  genre: boolean;
  dni: string;
  age: number;
}

export interface IMeta {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
}

export type IMetricsArray = {
  data: IMetrics[];
};

export interface IMetrics {
  biological_variable_name: string;
  biological_variable_unit: string;
  data: IData[];
  mean: number;
  min: number;
  max: number;
}

export interface IData {
  label: string;
  value: number;
}

export interface ICvrHistoryPoint {
  id: string;
  timestamp: string;
  value: string;
  cardiacAge: number;
}
