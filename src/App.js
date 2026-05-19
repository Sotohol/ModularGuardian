import { useState } from "react";
import Dashboard from "./components/Dashboard";
import AlertDetail from "./components/AlertDetail";
import Onboarding from "./components/Onboarding";
import VideoAnalyzer from "./components/VideoAnalyzer";
import "./App.css";
 
export default function App() {
  const [screen, setScreen] = useState("onboarding");
  const [selectedAlert, setSelectedAlert] = useState(null);
 
  return (
    <div style={{ height: "100vh", background: "#F8FAFC", overflow: "hidden" }}>
      {screen === "onboarding" && (
        <Onboarding onComplete={() => setScreen("dashboard")} />
      )}
      {screen === "dashboard" && (
        <Dashboard
          onAlertClick={(alert) => { setSelectedAlert(alert); setScreen("alert"); }}
          onVideoAnalyzer={() => setScreen("video")}
        />
      )}
      {screen === "alert" && (
        <AlertDetail alert={selectedAlert} onBack={() => setScreen("dashboard")} />
      )}
      {screen === "video" && (
        <VideoAnalyzer onBack={() => setScreen("dashboard")} />
      )}
    </div>
  );
}