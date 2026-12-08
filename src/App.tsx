import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { I18nProvider } from "@/hooks/use-i18n";
import { ThemeProvider } from "@/hooks/use-theme";
import { AuthProvider } from "@/hooks/use-auth";
import { HelmetProvider } from "react-helmet-async";
import { PublicLayout } from "@/components/PublicLayout";
import { AdminLayout } from "./components/admin/AdminLayout";
import HomePage from "./pages/HomePage";
import Index from "./pages/Index.tsx";
import ArticlePage from "./pages/ArticlePage.tsx";
import NotFound from "./pages/NotFound.tsx";
import LoginPageRoute from "./pages/LoginPage";
import AdminHome from "./pages/admin/AdminHome";
import AdminArticlesTable from "./pages/admin/AdminArticlesTable";
import AdminIssuesTable from "./pages/admin/AdminIssuesTable";
import AdminCoursesTable from "./pages/admin/AdminCoursesTable";
import AdminUsersTable from "./pages/admin/AdminUsersTable";
import AdminMembersGallery from "./pages/admin/AdminMembersGallery";
import AdminAcademicReport from "./pages/admin/AdminAcademicReport";
import AdminLibraryTable from "./pages/admin/AdminLibraryTable";
import AcademiaAbout from "./pages/academia/AcademiaAbout";
import AcademiaMission from "./pages/academia/AcademiaMission";
import AcademiaMethodology from "./pages/academia/AcademiaMethodology";
import AcademiaValues from "./pages/academia/AcademiaValues";
import AcademiaManifesto from "./pages/academia/AcademiaManifesto";
import AcademiaPress from "./pages/academia/AcademiaPress";
import AcademiaRecognition from "./pages/academia/AcademiaRecognition";
import AcademiaResources from "./pages/academia/AcademiaResources";
import AcademiaResourceDetail from "./pages/academia/AcademiaResourceDetail";
import AcademiaNetwork from "./pages/academia/AcademiaNetwork";
import AcademiaImpact from "./pages/academia/AcademiaImpact";
import AcademiaTeam from "./pages/academia/AcademiaTeam";
import AcademiaScientificCouncil from "./pages/academia/AcademiaScientificCouncil";
import AcademiaIntellectualProperty from "./pages/academia/AcademiaIntellectualProperty";
import AcademiaCooperation from "./pages/academia/AcademiaCooperation";
import AcademiaNonFormalEducation from "./pages/academia/AcademiaNonFormalEducation";
import AcademiaFormats from "./pages/academia/AcademiaFormats";
import AcademiaFoundations from "./pages/academia/AcademiaFoundations";
import AcademiaTimeline from "./pages/academia/AcademiaTimeline";
import AvaliacaoDashboard from "./pages/AvaliacaoDashboard";
import TeoriaDaMudanca from "./pages/TeoriaDaMudanca";
import ResetPassword from "./pages/ResetPassword";
import RegionLatam from "./pages/regions/RegionLatam";
import RegionAfrica from "./pages/regions/RegionAfrica";
import RegionEurope from "./pages/regions/RegionEurope";
import RegionAsia from "./pages/regions/RegionAsia";
import RegionNorthAmerica from "./pages/regions/RegionNorthAmerica";
import AgendaPage from "./pages/AgendaPage";
import EventPage from "./pages/EventPage";
import CoursesPage from "./pages/elearning/CoursesPage";
import CourseDetailPage from "./pages/elearning/CourseDetailPage";
import PartnersPage from "./pages/PartnersPage";
import ProfilePage from "./pages/ProfilePage";
import ParticipantDashboard from "./pages/ParticipantDashboard";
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
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/publicacoes" element={<Index />} />
              <Route path="/artigo/:id" element={<ArticlePage />} />
              <Route path="/academia" element={<AcademiaAbout />} />
              <Route path="/academia/missao" element={<AcademiaMission />} />
              <Route path="/academia/metodologia" element={<AcademiaMethodology />} />
              <Route path="/academia/valores" element={<AcademiaValues />} />
              <Route path="/academia/manifesto" element={<AcademiaManifesto />} />
              <Route path="/academia/press" element={<AcademiaPress />} />
              <Route path="/academia/reconhecimento" element={<AcademiaRecognition />} />
              <Route path="/academia/recursos" element={<AcademiaResources />} />
              <Route path="/academia/recursos/:id" element={<AcademiaResourceDetail />} />
              <Route path="/academia/rede" element={<AcademiaNetwork />} />
              <Route path="/academia/impacto" element={<AcademiaImpact />} />
              <Route path="/academia/equipa" element={<AcademiaTeam />} />
              <Route path="/academia/conselho-cientifico" element={<AcademiaScientificCouncil />} />
              <Route path="/academia/propriedade-intelectual" element={<AcademiaIntellectualProperty />} />
              <Route path="/academia/cooperacao" element={<AcademiaCooperation />} />
              <Route path="/academia/educacao-nao-formal" element={<AcademiaNonFormalEducation />} />
              <Route path="/academia/formatos" element={<AcademiaFormats />} />
              <Route path="/academia/fundamentos" element={<AcademiaFoundations />} />
              <Route path="/academia/timeline" element={<AcademiaTimeline />} />
              <Route path="/avaliacao" element={<AvaliacaoDashboard />} />
              <Route path="/teoria-da-mudanca" element={<TeoriaDaMudanca />} />
              <Route path="/agenda" element={<AgendaPage />} />
              <Route path="/agenda/:id" element={<EventPage />} />
              <Route path="/elearning" element={<CoursesPage />} />
              <Route path="/elearning/:id" element={<CourseDetailPage />} />
              <Route path="/parceiros" element={<PartnersPage />} />
              <Route path="/perfil" element={<ProfilePage />} />
              <Route path="/dashboard" element={<ParticipantDashboard />} />
              <Route path="/biblioteca" element={<LibraryPage />} />
              <Route path="/biblioteca/:id" element={<LibraryDetailPage />} />
              <Route path="/rede/latam" element={<RegionLatam />} />
              <Route path="/rede/africa" element={<RegionAfrica />} />
              <Route path="/rede/europa" element={<RegionEurope />} />
              <Route path="/rede/asia" element={<RegionAsia />} />
              <Route path="/rede/america-do-norte" element={<RegionNorthAmerica />} />
            </Route>
            <Route path="/login" element={<LoginPageRoute />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminHome />} />
              <Route path="articles" element={<AdminArticlesTable />} />
              <Route path="issues" element={<AdminIssuesTable />} />
              <Route path="courses" element={<AdminCoursesTable />} />
              <Route path="users" element={<AdminUsersTable />} />
              <Route path="members" element={<AdminMembersGallery />} />
              <Route path="academic" element={<AdminAcademicReport />} />
              <Route path="library" element={<AdminLibraryTable />} />
            </Route>
            <Route path="/reset-password" element={<ResetPassword />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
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
