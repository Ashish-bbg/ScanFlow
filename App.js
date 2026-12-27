import { useState } from "react";
import HomeScreen from "./src/screens/HomeScreen";
import CameraScreen from "./src/screens/CameraScreen";
import ScanViewer from "./src/screens/ScanViewer";
import { deleteScan } from "./src/services/scanStorage";
import CropScreen from "./src/screens/CropScreen";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import GestureDemo from "./src/screens/Gesture";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppContent />
    </GestureHandlerRootView>
  );
}

function AppContent() {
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

  const [screen, setScreen] = useState("home");

  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // open specific photo
  const [selectedScan, setSelectedScan] = useState(null);

  // display the screen based on user selection
  if (screen === "camera") {
    return (
      <CameraScreen
        onClose={() => setScreen("home")}
        onUsePhoto={(uri) => {
          setSelectedPhoto(uri);
          setScreen("crop");
        }}
      />
    );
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

  if (screen === "crop") {
    return (
      <CropScreen photoUri={selectedPhoto} onCancel={() => setScreen("home")} />
    );
  }

  // return <GestureDemo />;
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
