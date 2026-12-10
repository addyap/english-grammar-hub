import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BASE_PATH } from "@/lib/seo";
import AntonyAddyBar from "@/components/AntonyAddyBar";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ThemeProvider } from "@/components/ThemeProvider";
import HomePage from "@/pages/HomePage";
import SectionPage from "@/pages/SectionPage";
import TopicPage from "@/pages/TopicPage";
import ExercisePage from "@/pages/ExercisePage";
import CountriesPage from "@/pages/CountriesPage";
import ResourcesPage from "@/pages/ResourcesPage";
import IrregularVerbsPage from "@/pages/IrregularVerbsPage";
import BritishVsAmericanPage from "@/pages/BritishVsAmericanPage";
import ConfusedWordsPage from "@/pages/ConfusedWordsPage";
import FalseFriendsPage from "@/pages/FalseFriendsPage";
import PunctuationPage from "@/pages/PunctuationPage";
import LinkingWordsPage from "@/pages/LinkingWordsPage";
import ProgressPage from "@/pages/ProgressPage";
import ContrastPracticePage from "@/pages/ContrastPracticePage";
import ContrastExercisePage from "@/pages/ContrastExercisePage";
import NotFoundPage from "@/pages/NotFoundPage";
import MentionsLegalesPage from "@/pages/MentionsLegalesPage";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={BASE_PATH}>
        <AntonyAddyBar />
        <SiteHeader />
        {/* At least a screen tall: pages that load their content after the
            first render (topics, exercises) otherwise show the footer right
            under the header and then push it down, a layout shift Search
            Console flagged on desktop (CLS 0.47). */}
        <main className="min-h-[100svh]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/section/:sectionSlug" element={<SectionPage />} />
          <Route path="/grammar/:topicSlug" element={<TopicPage />} />
          <Route path="/grammar/:topicSlug/exercise/:exerciseIndex" element={<ExercisePage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/countries" element={<CountriesPage />} />
          <Route path="/irregular-verbs" element={<IrregularVerbsPage />} />
          <Route path="/british-vs-american" element={<BritishVsAmericanPage />} />
          <Route path="/confused-words" element={<ConfusedWordsPage />} />
          <Route path="/false-friends" element={<FalseFriendsPage />} />
          <Route path="/punctuation" element={<PunctuationPage />} />
          <Route path="/linking-words" element={<LinkingWordsPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/contrast-practice" element={<ContrastPracticePage />} />
          <Route path="/contrast-practice/:pairSlug" element={<ContrastExercisePage />} />
          <Route path="/mentions-legales" element={<MentionsLegalesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </main>
        <SiteFooter />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
