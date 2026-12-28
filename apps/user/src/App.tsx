import { Route, BrowserRouter, Routes } from "react-router-dom";
import { HomePage } from "@/app/pages/home";
import { InformationPage } from "@/app/pages/Information";
import { SettingPage } from "@/app/pages/Setting";
import { TimeTablePage } from "@/app/pages/Timetable";
import { CalendarPage } from "@/app/pages/calendar";
import { SetupPage } from "@/app/pages/setup";
import { ThemePage } from "@/app/pages/theme";
import Layout from "@/app/Layout";
import { Toaster } from "@/shared/ui/toast";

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
        <Route path="/setup" element={<SetupPage />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
