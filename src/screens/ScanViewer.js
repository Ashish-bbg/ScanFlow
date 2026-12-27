import { Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function ScanViewer({ scan, onClose, onDelete }) {
  function confirmDelete() {
    Alert.alert("Delete Scan", "Are you sure you want to delete this scan?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => onDelete(scan),
      },
    ]);
  }

  return (
    <View style={styles.viewerContainer}>
      <Pressable style={styles.viewerBackButton} onPress={onClose}>
        <Text style={styles.viewerBackText}>← Back</Text>
      </Pressable>

      <Text style={styles.viewerTitle}>{scan.name}</Text>

      <Image
        source={{ uri: scan.uri }}
        style={styles.fullImage}
        resizeMode="contain"
      />
      <Pressable style={styles.deleteButton} onPress={confirmDelete}>
        <Text style={styles.deleteButtonText}>Delete Scan</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  viewerContainer: {
    flex: 1,
    backgroundColor: "#111",
    padding: 20,
  },

  viewerBackButton: {
    marginTop: 35,
    marginBottom: 20,
  },

  viewerBackText: {
    color: "#fff",
    fontSize: 18,
  },

  viewerTitle: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 15,
  },

  fullImage: {
    flex: 1,
    width: "100%",
  },
  deleteButton: {
    backgroundColor: "#dc2626",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },

  deleteButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
