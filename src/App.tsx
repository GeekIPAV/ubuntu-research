import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/hooks/use-i18n";
import { ThemeProvider } from "@/hooks/use-theme";
import { AuthProvider } from "@/hooks/use-auth";
import { HelmetProvider } from "react-helmet-async";
import { ProtectedLayout } from "@/components/ProtectedLayout";
import { AdminLayout } from "./components/admin/AdminLayout";
import NotFound from "./pages/NotFound.tsx";
import LoginPageRoute from "./pages/LoginPage";
import ResetPassword from "./pages/ResetPassword";
import AdminHome from "./pages/admin/AdminHome";
import AdminArticlesTable from "./pages/admin/AdminArticlesTable";
import AdminIssuesTable from "./pages/admin/AdminIssuesTable";
import AdminCoursesTable from "./pages/admin/AdminCoursesTable";
import AdminUsersTable from "./pages/admin/AdminUsersTable";
import AdminMembersGallery from "./pages/admin/AdminMembersGallery";
import AdminAcademicReport from "./pages/admin/AdminAcademicReport";
import AdminLibraryTable from "./pages/admin/AdminLibraryTable";
import AdminPermissions from "./pages/admin/AdminPermissions";
import AdminManager from "./pages/admin/AdminManager";
import CoursesPage from "./pages/elearning/CoursesPage";
import CourseDetailPage from "./pages/elearning/CourseDetailPage";
import ProfilePage from "./pages/ProfilePage";
import DashboardPage from "./pages/DashboardPage";
import LibraryPage from "./pages/LibraryPage";
import LibraryDetailPage from "./pages/LibraryDetailPage";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <I18nProvider>
          <AuthProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Routes>
                  <Route path="/login" element={<LoginPageRoute />} />
                  <Route path="/reset-password" element={<ResetPassword />} />

                  <Route element={<ProtectedLayout />}>
                    <Route path="/" element={null} />
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/perfil" element={<ProfilePage />} />
                    <Route path="/elearning" element={<CoursesPage />} />
                    <Route path="/elearning/:id" element={<CourseDetailPage />} />
                    <Route path="/biblioteca" element={<LibraryPage />} />
                    <Route path="/biblioteca/:id" element={<LibraryDetailPage />} />
                  </Route>

                  <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<AdminHome />} />
                    <Route path="articles" element={<AdminArticlesTable />} />
                    <Route path="issues" element={<AdminIssuesTable />} />
                    <Route path="courses" element={<AdminCoursesTable />} />
                    <Route path="users" element={<AdminUsersTable />} />
                    <Route path="members" element={<AdminMembersGallery />} />
                    <Route path="academic" element={<AdminAcademicReport />} />
                    <Route path="library" element={<AdminLibraryTable />} />
                    <Route path="permissions" element={<AdminPermissions />} />
                    <Route path="manager" element={<AdminManager />} />
                  </Route>

                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
          </AuthProvider>
        </I18nProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
