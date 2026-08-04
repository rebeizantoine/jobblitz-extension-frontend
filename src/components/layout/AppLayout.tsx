import { useLocation } from "react-router-dom";
import { Sidebar } from "@/components/navigation/Sidebar";
import { InsightsPanel } from "./InsightsPanel";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { pathname } = useLocation();

  const isProfile = pathname === "/" || pathname === "/profile";
  const isDashboard = pathname === "/dashboard";
  const isResume = pathname === "/resume";
  const isApplications = pathname === "/applications";
  const isExtension = pathname === "/extension";

  const showProfileInsights = isProfile || isDashboard || isResume;

  const showRightPanel = showProfileInsights || isApplications || isExtension;

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Sidebar />

      <main
        className={`ml-[220px] ${
          showRightPanel ? "xl:mr-[320px]" : ""
        } min-h-screen px-6 xl:px-10 py-8`}
      >
        {children}
      </main>

      {showProfileInsights && (
        <div className="hidden xl:block">
          <InsightsPanel variant="profile" />
        </div>
      )}

      {isApplications && (
        <div className="hidden xl:block">
          <InsightsPanel variant="applications" />
        </div>
      )}

      {isExtension && (
        <div className="hidden xl:block">
          <InsightsPanel variant="extension" />
        </div>
      )}
    </div>
  );
}
