import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "#080D18", minHeight: "100vh" }}>
      <Sidebar />
      <Header />
      <main className="ml-64 pt-16" style={{ background: "#080D18", minHeight: "100vh" }}>
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
