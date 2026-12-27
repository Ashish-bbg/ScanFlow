import { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  View,
  StyleSheet,
  Image,
} from "react-native";
import { getAllScans } from "../services/scanStorage";

function HomeScreen({ onStartScan, onOpenScan }) {
  const [scans, setScans] = useState([]);

  useEffect(() => {
    async function loadScans() {
      try {
        const savedScans = await getAllScans();

        setScans(savedScans);
        // console.log("Saved scans:", savedScans);
      } catch (error) {
        console.error("Error loading scans:", error);
      }
    }
    loadScans();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
    >
      <StatusBar barStyle={"dark-content"} />

      <Text style={styles.title}>ScanFlow</Text>

      <Text style={styles.subtitle}>Your documents, all in one place</Text>

      <Pressable style={styles.scanButton} onPress={onStartScan}>
        <Text style={styles.buttonText}>+ New Scan</Text>
      </Pressable>

      <View style={styles.recentScansContaner}>
        <Text style={styles.sectionTitle}>Recent Scans</Text>

        <View style={styles.scansGrid}>
          {scans.map((scan) => (
            <Pressable
              key={scan.name}
              style={styles.scanCard}
              onPress={() => onOpenScan(scan)}
            >
              <Image
                source={{ uri: scan.uri }}
                style={styles.scanThumbnail}
                resizeMode="cover"
              />

              <Text style={styles.scanName} numberOfLines={1}>
                {scan.name}
              </Text>
            </Pressable>
          ))}
        </View>
        {scans.length === 0 && (
          <Text style={styles.emptyMessage}>
            No scans yet. Start by scanning a document!
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

export default HomeScreen;
// Styles

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 24,
    paddingTop: 70,
  },
  scrollContent: {
    // padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#172554",
  },

  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 8,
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

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 40,
    color: "#172554",
  },
  recentScansContainer: {
    marginTop: 30,
    width: "100%",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
    marginLeft: 10,
    marginBottom: 15,
    color: "#222",
  },

  scansGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  scanCard: {
    width: "47%",
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
  },

  scanThumbnail: {
    width: "100%",
    height: 150,
    borderRadius: 8,
  },

  scanName: {
    marginTop: 8,
    fontSize: 12,
    color: "#444",
  },

  emptyMessage: {
    color: "#777",
    fontSize: 14,
    marginTop: 10,
  },
});
