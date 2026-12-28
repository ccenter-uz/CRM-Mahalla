import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// UX guard only: the cookie can be forged, the API must check the role.
const ControlLayout = async ({ children }: { children: React.ReactNode }) => {
  if ((await cookies()).get("role")?.value !== "admin") redirect("/");

  return <>{children}</>;
};
export default ControlLayout;
