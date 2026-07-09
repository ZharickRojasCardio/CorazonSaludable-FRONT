"use client";

import HeaderSection from "@/components/dashboard/headerSection";
import { Tab, Tabs } from "@mui/material";
import { useTranslations } from "next-intl";
import { useState } from "react";
import DoctorsTab from "./_tabs/DoctorsTab";
import AdministratorsTab from "./_tabs/AdministratorsTab";

export default function AdminPage() {
  const t = useTranslations("dashboard.admin");

  const [tabIndex, setTabIndex] = useState(0);

  const handleChangeTab = (_: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  return (
    <>
      <HeaderSection title={t("label")} />
      <section className="flex p-4 min-h-0 h-full">
        <div className="bg-white grow">
          <div className="flex flex-col min-h-0 h-full">
            <div className="flex flex-col grow">
              <Tabs value={tabIndex} onChange={handleChangeTab}>
                <Tab label="Doctores" />
                <Tab label="Administradores" />
              </Tabs>
              <div
                className={`${tabIndex !== 0 ? "hidden" : ""} p-4 flex grow`}
              >
                <DoctorsTab />
              </div>
              <div
                className={`${tabIndex !== 1 ? "hidden" : ""} p-4 flex grow`}
              >
                <AdministratorsTab />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
