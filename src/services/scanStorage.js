import { Directory, Paths, File } from "expo-file-system";

function getScansDirectory() {
  return new Directory(Paths.document, "scans");
}

export async function saveScan(sourceUri) {
  const scansDirectory = getScansDirectory();

  if (!scansDirectory.exists) {
    scansDirectory.create();
  }

  const sourceFile = new File(sourceUri);

  const destinationFile = new File(scansDirectory, `scan-${Date.now()}.jpg`);

  await sourceFile.copy(destinationFile);

  return {
    name: destinationFile.name,
    uri: destinationFile.uri,
  };
}

export async function getAllScans() {
  const scansDirectory = getScansDirectory();

  if (!scansDirectory.exists) {
    return [];
  }

  const files = scansDirectory.list();
  // console.log(files);

  const savedScans = files
    .filter((file) => file instanceof File)
    .map((file) => ({
      name: file.name,
      uri: file.uri,
    }));
  // console.log("Filtered:", savedScans);

  return savedScans;
}

export async function deleteScan(uri) {
  const file = new File(uri);

  if (file.exists) {
    await file.delete();
  }
}
