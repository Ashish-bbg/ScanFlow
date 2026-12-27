import { useState } from "react";
import HomeScreen from "./src/screens/HomeScreen";
import CameraScreen from "./src/screens/CameraScreen";
import ScanViewer from "./src/screens/ScanViewer";
import { deleteScan } from "./src/services/scanStorage";

export default function App() {
  const [screen, setScreen] = useState("home");

  // open specific photo
  const [selectedScan, setSelectedScan] = useState(null);

  // display the screen based on user selection
  if (screen === "camera") {
    return <CameraScreen onClose={() => setScreen("home")} />;
  }

  if (screen === "viewer") {
    return (
      <ScanViewer
        scan={selectedScan}
        onClose={() => setScreen("home")}
        onDelete={handleDeleteScan}
      />
    );
  }

  async function handleDeleteScan(scan) {
    try {
      await deleteScan(scan.uri);
      setSelectedScan(null);
      setScreen("home");
    } catch (error) {
      console.error("Error deleting scan:", error);
      alert("Could not delete scan");
    }
  }

  return (
    <HomeScreen
      onStartScan={() => setScreen("camera")}
      onOpenScan={(scan) => {
        setSelectedScan(scan);
        setScreen("viewer");
      }}
    />
  );
}
