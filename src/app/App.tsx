import { Route, Routes } from 'react-router';

import { AboutPage } from '../pages/AboutPage';
import { BlogPage } from '../pages/BlogPage';
import { BookPage } from '../pages/BookPage';
import { CvPage } from '../pages/CvPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { PersonalPage } from '../pages/PersonalPage';
import { PostPage } from '../pages/PostPage';
import { PrivacyPage } from '../pages/PrivacyPage';
import { ProfessionalPage } from '../pages/ProfessionalPage';
import { ProjectPage } from '../pages/ProjectPage';
import { PreferencesProvider } from '../preferences/preferences';
import { Layout } from './Layout';

export function App() {
  return (
    <PreferencesProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="personale" element={<PersonalPage />} />
          <Route path="professionale" element={<ProfessionalPage />} />
          <Route path="cv" element={<CvPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:id" element={<PostPage />} />
          <Route path="progetti/:id" element={<ProjectPage />} />
          <Route path="libri/:id" element={<BookPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </PreferencesProvider>
  );
}
