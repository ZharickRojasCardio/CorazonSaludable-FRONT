import {
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { IPatientByDoctor } from "../core/interfaces";

interface BasicInfoSectionProps {
  currentPatient: IPatientByDoctor | null;
}

export default function BasicInfoSection({
  currentPatient,
}: BasicInfoSectionProps) {
  const t = useTranslations("dashboard.patients");

  return (
    <section className={`bg-white ${currentPatient ? "visible" : "hidden"}`}>
      <div className="px-4 pt-4 text-xl font-bold">
        {t("patientInfo.label")}
      </div>
      <div className="p-4">
        <TableContainer component={Paper} elevation={0}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>{t("patientInfo.name")}</TableCell>
                <TableCell>{t("patientInfo.gender")}</TableCell>
                <TableCell>{t("patientInfo.age")}</TableCell>
                <TableCell>{t("patientInfo.idNumber")}</TableCell>
                {/* <TableCell>{t("patientInfo.cardiovascularRisk")}</TableCell> */}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>{currentPatient?.patient.name}</TableCell>
                <TableCell>
                  {currentPatient?.patient.genre ? "F" : "M"}
                </TableCell>
                <TableCell>{currentPatient?.patient.age}</TableCell>
                <TableCell>{currentPatient?.patient.dni}</TableCell>
                {/* <TableCell >
                  <Chip label="Bajo" color="success" size="small" />
                </TableCell> */}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </div>
    </section>
  );
}
