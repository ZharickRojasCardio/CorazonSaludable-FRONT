"use client";

import LogoImage from "../images/logoImage";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
import BarChartIcon from "@mui/icons-material/BarChart";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import FeedIcon from "@mui/icons-material/Feed";
import SettingsIcon from "@mui/icons-material/Settings";
import { IconButton, Tooltip } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { Roles } from "@/domain/auth/enums";

export default function SideNav() {
  const t = useTranslations("dashboard.sideNav");
  const session = useSession();
  const isAdmin = session.data?.user.rol === Roles.ADMIN;
  const pathName = usePathname();
  const router = useRouter();
  const isPatientsSelected = pathName.includes("patients");
  const isStatisticsSelected = pathName.includes("statistics");
  const isAdminSelected = pathName.includes("admin");
  const isArticlesAdminSelected = pathName.includes("articles");
  const isConfigsSelected = pathName.includes("configs");

  return (
    <div className="max-w-20 flex flex-col items-center justify-between h-screen bg-[#eff3f9]">
      <ul>
        <div className="p-5">
          <LogoImage width={42} height={42} />
        </div>
        {!isAdmin && (
          <>
            <li>
              <Tooltip title={t("patients")} placement="right" arrow>
                <div
                  className={`flex justify-center items-center h-11 mb-1 hover:cursor-pointer group  ${
                    isPatientsSelected ? "bg-[#b3a6f066]" : ""
                  } `}
                  onClick={() => router.replace("/patients")}
                >
                  <IconButton key="patients" disableRipple>
                    <SupervisedUserCircleIcon
                      className={`text-[#4a27d4] ${
                        !isPatientsSelected ? "group-hover:text-[#6547da]" : ""
                      }`}
                    />
                  </IconButton>
                </div>
              </Tooltip>
            </li>
            <li>
              <Tooltip title={t("statistics")} placement="right" arrow>
                <div
                  className={`flex justify-center items-center h-11 hover:hover:cursor-pointer group ${
                    isStatisticsSelected ? "bg-[#b3a6f066]" : ""
                  } `}
                  onClick={() => router.replace("/statistics")}
                >
                  <IconButton key="patients" disableRipple>
                    <BarChartIcon
                      className={`text-[#4a27d4] ${
                        !isStatisticsSelected
                          ? "group-hover:text-[#6547da]"
                          : ""
                      } `}
                    />
                  </IconButton>
                </div>
              </Tooltip>
            </li>
          </>
        )}
        {isAdmin && (
          <>
            <li>
              <Tooltip title={t("usersAdmin")} placement="right" arrow>
                <div
                  className={`flex justify-center items-center h-11 hover:hover:cursor-pointer group ${
                    isAdminSelected ? "bg-[#b3a6f066]" : ""
                  } `}
                  onClick={() => router.replace("/admin")}
                >
                  <IconButton key="admin" disableRipple>
                    <AdminPanelSettingsIcon
                      className={`text-[#4a27d4] ${
                        !isAdminSelected ? "group-hover:text-[#6547da]" : ""
                      } `}
                    />
                  </IconButton>
                </div>
              </Tooltip>
            </li>
            <li>
              <Tooltip title={t("articlesAdmin")} placement="right" arrow>
                <div
                  className={`flex justify-center items-center h-11 hover:hover:cursor-pointer group ${
                    isArticlesAdminSelected ? "bg-[#b3a6f066]" : ""
                  } `}
                  onClick={() => router.replace("/articles")}
                >
                  <IconButton key="admin" disableRipple>
                    <FeedIcon
                      className={`text-[#4a27d4] ${
                        !isArticlesAdminSelected
                          ? "group-hover:text-[#6547da]"
                          : ""
                      } `}
                    />
                  </IconButton>
                </div>
              </Tooltip>
            </li>
            <li>
              <Tooltip title={t("configs")} placement="right" arrow>
                <div
                  className={`flex justify-center items-center h-11 hover:hover:cursor-pointer group ${
                    isConfigsSelected ? "bg-[#b3a6f066]" : ""
                  } `}
                  onClick={() => router.replace("/configs")}
                >
                  <IconButton key="configs" disableRipple>
                    <SettingsIcon
                      className={`text-[#4a27d4] ${
                        !isConfigsSelected ? "group-hover:text-[#6547da]" : ""
                      } `}
                    />
                  </IconButton>
                </div>
              </Tooltip>
            </li>
          </>
        )}
      </ul>
    </div>
  );
}
