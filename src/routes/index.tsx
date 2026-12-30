import { Navigate, Routes, Route } from 'react-router-dom';
import { GUIDES } from '../data/guides';
import { SiteLayout } from '../components/layout/SiteLayout';
import { HomePage } from '../pages/HomePage';
import { FeaturesPage } from '../pages/FeaturesPage';
import { ClassesPage } from '../pages/ClassesPage';
import { ClassDetailPage } from '../pages/ClassDetailPage';
import { InstallPage } from '../pages/InstallPage';
import { DownloadPage } from '../pages/DownloadPage';
import { SupportPage } from '../pages/SupportPage';
import { DonatePage } from '../pages/DonatePage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { UpdatesPage } from '../pages/UpdatesPage';
import { GuidesIndexPage } from '../pages/GuidesIndexPage';
import { GuidePage } from '../pages/GuidePage';
import { AboutPage } from '../pages/AboutPage';
import { StoryPage } from '../pages/StoryPage';
import { SkillsPage } from '../pages/SkillsPage';
import { RobloxPage } from '../pages/RobloxPage';
import { SimulatorPage } from '../pages/SimulatorPage';
import { MonstersPage } from '../pages/MonstersPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { CommunityListPage } from '../pages/community/CommunityListPage';
import { CommunityPostDetailPage } from '../pages/community/CommunityPostDetailPage';
import { CommunityPostFormPage } from '../pages/community/CommunityPostFormPage';

function communityRoutes(boardId: 'free' | 'qna', base: string) {
  return (
    <>
      <Route path={base} element={<CommunityListPage boardId={boardId} />} />
      <Route path={`${base}/new`} element={<CommunityPostFormPage boardId={boardId} mode="new" />} />
      <Route
        path={`${base}/:postId/edit`}
        element={<CommunityPostFormPage boardId={boardId} mode="edit" />}
      />
      <Route path={`${base}/:postId`} element={<CommunityPostDetailPage boardId={boardId} />} />
    </>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/story" element={<StoryPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/classes" element={<ClassesPage />} />
        <Route path="/classes/:classId" element={<ClassDetailPage />} />
        <Route path="/installation" element={<InstallPage />} />
        <Route path="/install" element={<Navigate to="/installation/" replace />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/monsters" element={<MonstersPage />} />
        <Route path="/roblox" element={<RobloxPage />} />
        <Route path="/simulator" element={<SimulatorPage />} />
        <Route path="/download" element={<DownloadPage />} />
        {communityRoutes('free', '/community/free')}
        {communityRoutes('qna', '/community/qna')}
        <Route path="/support" element={<SupportPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/updates" element={<UpdatesPage />} />
        <Route path="/guides" element={<GuidesIndexPage />} />
        {GUIDES.map((guide) => (
          <Route key={guide.slug} path={`/guides/${guide.slug}`} element={<GuidePage slug={guide.slug} />} />
        ))}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
