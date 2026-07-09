import { Avatar, Fade, IconButton, Menu, MenuItem } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { signOut, useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { MouseEvent, useState } from "react";

interface HeaderSectionProps {
  title: string;
}

interface ProfileAvatar {
  initials: string;
  isOpen: boolean;
  anchorEl: HTMLElement | null;
  onClick: (event: MouseEvent<HTMLElement>) => void;
  handleClose: () => void;
}

export default function HeaderSection({ title }: HeaderSectionProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const session = useSession();

  const handleProfileMenuClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <header className="flex-none flex justify-between items-center h-[4.6rem] min-h-[4.6rem] max-hh-[4.6rem] bg-white">
      <div className="p-4">
        <p className="text-gray-800 text-xl">{title}</p>
      </div>
      <div className="p-5">
        <ProfileAvatar
          initials={session.data?.user?.name?.charAt(0) ?? "U"}
          isOpen={open}
          anchorEl={anchorEl}
          onClick={handleProfileMenuClick}
          handleClose={handleClose}
        />
      </div>
    </header>
  );
}

function ProfileAvatar({
  initials,
  isOpen,
  anchorEl,
  onClick,
  handleClose,
}: ProfileAvatar) {
  const t = useTranslations("dashboard.sideNav.account");

  const handleLogOut = () => {
    signOut({
      redirectTo: "/",
      redirect: true,
    });
  };

  return (
    <>
      <IconButton
        onClick={onClick}
        size="small"
        aria-controls={isOpen ? "account-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={isOpen ? "true" : undefined}
      >
        <Avatar>{initials}</Avatar>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={isOpen}
        onClose={handleClose}
        onClick={handleClose}
        TransitionComponent={Fade}
        anchorOrigin={{
          horizontal: "right",
          vertical: "bottom",
        }}
      >
        <MenuItem onClick={handleLogOut}>
          <div className="flex gap-4">
            <LogoutIcon />
            {t("logout")}
          </div>
        </MenuItem>
      </Menu>
    </>
  );
}
