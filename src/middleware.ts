export { default } from "next-auth/middleware";

export const config = {
  matcher: ["/", "/incidents/:path*", "/team/:path*", "/settings/:path*"],
};
