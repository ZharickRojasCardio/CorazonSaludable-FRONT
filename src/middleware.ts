import { auth } from "@/auth";
import { Roles } from "./domain/auth/enums";
import { NextResponse } from "next/server";

const adminPaths = ["/admin", "/configs", "/articles"];
const doctorPaths = ["/patients", "/statistics"];

const canAccessPath = (rol: string, pathName: string) => {
  if (rol === Roles.ADMIN) {
    return adminPaths.includes(pathName);
  } else if (rol === Roles.DOCTOR) {
    return doctorPaths.includes(pathName);
  }

  return false;
};

export default auth((req) => {
  const { auth, nextUrl } = req;

  if (!auth && nextUrl.pathname !== "/") {
    return NextResponse.redirect(new URL("/", nextUrl.origin));
  }

  if (auth && !canAccessPath(auth.user.rol, nextUrl.pathname)) {
    const url = auth.user.rol === Roles.ADMIN ? "/admin" : "/patients";
    return NextResponse.redirect(new URL(url, req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/patients/:path*",
    "/statistics/:path*",
    "/admin/:path*",
    "/articles/:path*",
    "/configs/:path*",
    "/dashboard/:path*",
  ],
};
