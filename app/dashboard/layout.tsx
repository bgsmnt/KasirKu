import { Navbar } from "../components/ui/layout/navbar";
import { Sidebar } from "../components/ui/layout/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Sidebar />
      <Navbar />
      {children}
    </>
  );
}