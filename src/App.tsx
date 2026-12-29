import { lazy, Suspense } from "react";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import Layout from "@/app/Layout";
import { Toaster } from "@/shared/ui/toast";

const HomePage = lazy(() => import("@/app/pages/home").then(({ HomePage }) => ({ default: HomePage })));
const InformationPage = lazy(() =>
  import("@/app/pages/Information").then(({ InformationPage }) => ({ default: InformationPage })),
);
const SettingPage = lazy(() =>
  import("@/app/pages/Setting").then(({ SettingPage }) => ({ default: SettingPage })),
);
const TimeTablePage = lazy(() =>
  import("@/app/pages/Timetable").then(({ TimeTablePage }) => ({ default: TimeTablePage })),
);
const CalendarPage = lazy(() =>
  import("@/app/pages/calendar").then(({ CalendarPage }) => ({ default: CalendarPage })),
);
const SetupPage = lazy(() => import("@/app/pages/setup").then(({ SetupPage }) => ({ default: SetupPage })));
const ThemePage = lazy(() => import("@/app/pages/theme").then(({ ThemePage }) => ({ default: ThemePage })));

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/timetable" element={<TimeTablePage />} />
          <Route path="/information" element={<InformationPage />} />
          <Route path="/theme" element={<ThemePage />} />
          <Route path="/setting" element={<SettingPage />} />
        </Route>
        <Route
          path="/setup"
          element={
            <Suspense fallback={<p role="status">화면을 불러오는 중입니다.</p>}>
              <SetupPage />
            </Suspense>
          }
        />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
