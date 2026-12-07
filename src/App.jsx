import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import FeedPage from './features/feed/FeedPage';
import PlaygroundPage from './features/playground/PlaygroundPage';
import HobbiesPage from './features/hobbies/HobbiesPage';
import BuddyPage from './features/buddy/BuddyPage';
import SettingsPage from './features/settings/SettingsPage';
import ExplorePage from './features/explore/ExplorePage';
import HobbyKitPage from './features/hobbies/HobbyKitPage';
import HobbyFinderPage from './features/hobbies/HobbyFinderPage';
import CommunityPage from './features/community/CommunityPage';
import ClubPage from './features/community/ClubPage';


export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<FeedPage />} />
          <Route path="explore" element={<ExplorePage />} />
          <Route path="playground" element={<PlaygroundPage />} />
          <Route path="hobbies" element={<HobbiesPage />} />
          <Route path="hobbies/:hobbyId" element={<HobbyKitPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="community/:clubId" element={<ClubPage />} />
          <Route path="buddy" element={<BuddyPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
          <Route path="hobbies/finder" element={<HobbyFinderPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}