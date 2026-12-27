import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import {
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { saveScan } from "../services/scanStorage";

// Camera screen component
export default function CameraScreen({ onClose, onUsePhoto }) {
  const [permission, requestPermission] = useCameraPermissions();

  // camera screen ref
  const cameraRef = useRef(null);

  // capture img uri
  const [photo, setPhoto] = useState(null);

  //capture photo
  async function takePicture() {
    if (cameraRef.current) {
      const result = await cameraRef.current.takePictureAsync();
      setPhoto(result.uri);
    }
  }

  function retakePicture() {
    setPhoto(null);
  }

  // Save photo
  async function savePhoto() {
    try {
      await saveScan(photo);
      alert("Photo saved successfully");
      onClose();
    } catch (error) {
      console.error("Error saving photo:", error);
      alert("Could not save photo.");
    }
  }

  // Permission status loading
  if (!permission) {
    return (
      <View style={styles.permissionContainer}>
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  // Permission not given
  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionTitle}>Camera Permission Required</Text>

        <Text style={styles.permissionText}>
          ScanFlow needs camera access to scan documents.
        </Text>

        <Pressable style={styles.scanButton} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </Pressable>

        <Pressable onPress={onClose}>
          <Text style={styles.backText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  // Display captured photo
  if (photo) {
    return (
      <View style={styles.previewContainer}>
        <Text style={styles.previewTitle}>Preview Document</Text>
        <Image
          source={{ uri: photo }}
          style={styles.previewImage}
          resizeMode="contain"
        />

        <View style={styles.previewButtons}>
          <Pressable style={styles.retakeButton} onPress={retakePicture}>
            <Text style={styles.buttonText}>Retake</Text>
          </Pressable>

          <Pressable
            style={styles.usePhotoButton}
            onPress={() => onUsePhoto(photo)}
          >
            <Text style={styles.buttonText}>User Photo</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // Permisson granted: display camera

  return (
    <View style={styles.cameraContainer}>
      <StatusBar barStyle="light-content" />

      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing="back"
      />

      <Pressable style={styles.backButton} onPress={onClose}>
        <Text style={styles.backButtonText}>x Close</Text>
      </Pressable>

      <View style={styles.captureControls}>
        <Text style={styles.cameraHint}>
          Position your document inside the camera.
        </Text>

        <Pressable style={styles.captureButton} onPress={takePicture}>
          <View style={styles.captureButtonInner} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
  },

  permissionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },

  permissionText: {
    textAlign: "center",
    color: "#64748B",
  },

  scanButton: {
    backgroundColor: "#2563EB",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 35,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  backText: {
    marginTop: 25,
    color: "#2563EB",
    fontSize: 16,
  },

  cameraContainer: {
    flex: 1,
    backgroundColor: "#000000",
  },

  backButton: {
    position: "absolute",
    top: 55,
    left: 20,
    backgroundColor: "#333333",
    padding: 12,
    borderRadius: 10,
  },

  backButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
  },

  cameraControls: {
    position: "absolute",
    bottom: 55,
    alignSelf: "center",
  },

  cameraHint: {
    color: "#FFFFFF",
    fontSize: 14,
    backgroundColor: "#333333",
    padding: 12,
    borderRadius: 10,
  },

  previewContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
    paddingTop: 60,
  },

  previewTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 20,
  },

  previewImage: {
    flex: 1,
    width: "100%",
  },

  previewButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
    marginBottom: 20,
  },

  retakeButton: {
    flex: 1,
    backgroundColor: "#64748B",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  usePhotoButton: {
    flex: 1,
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  captureControls: {
    position: "absolute",
    bottom: 45,
    alignSelf: "center",
    alignItems: "center",
    gap: 25,
  },

  captureButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 5,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  captureButtonInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#FFFFFF",
  },
});
