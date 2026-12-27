import { useEffect, useMemo, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

export default function CropScreen({ photoUri, onCancel }) {
  const [imageSize, setImageSize] = useState(null);

  const [containerSize, setContainerSize] = useState(null);

  const left = useSharedValue(0);
  const top = useSharedValue(0);
  const right = useSharedValue(0);
  const bottom = useSharedValue(0);

  const displayedImage = useMemo(() => {
    if (!imageSize || !containerSize) {
      return null;
    }

    const scale = Math.min(
      containerSize.width / imageSize.width,
      containerSize.height / imageSize.height,
    );

    const width = imageSize.width * scale;
    const height = imageSize.height * scale;

    const offsetX = (containerSize.width - width) / 2;
    const offsetY = (containerSize.height - height) / 2;

    return {
      width,
      height,
      offsetX,
      offsetY,
      scale,
    };
  }, [imageSize, containerSize]);

  const initialCrop = useMemo(() => {
    if (!displayedImage) {
      return null;
    }

    return {
      left: displayedImage.offsetX,
      top: displayedImage.offsetY,
      width: displayedImage.width,
      height: displayedImage.height,
    };
  }, [displayedImage]);

  //   Crop top-left
  useEffect(() => {
    if (!initialCrop) {
      return;
    }

    left.value = initialCrop.left;
    top.value = initialCrop.top;

    right.value = initialCrop.left + initialCrop.width;
    bottom.value = initialCrop.top + initialCrop.height;
  }, [initialCrop]);

  // getting image dimention
  useEffect(() => {
    Image.getSize(
      photoUri,
      (width, height) => {
        setImageSize({ width, height });
      },
      (error) => {
        console.error("Could not get image dimensions:", error);
      },
    );
  }, [photoUri]);

  //   create top left gesture
  const startLeft = useSharedValue(0);
  const startTop = useSharedValue(0);

  //   create top right gesture
  const startRight = useSharedValue(0);
  const startTopRight = useSharedValue(0);

  //   create bottom left
  const startBottomLeft = useSharedValue(0);
  const startLeftBottom = useSharedValue(0);

  //  create bottom right
  const startBottomRight = useSharedValue(0);
  const startRightBottom = useSharedValue(0);

  //  Gestures start

  const topLeftGesture = usePanGesture({
    onActivate: () => {
      startLeft.value = left.value;
      startTop.value = top.value;
    },

    onUpdate: (event) => {
      const newLeft = startLeft.value + event.translationX;
      const newTop = startTop.value + event.translationY;

      left.value = Math.max(
        displayedImage.offsetX,
        Math.min(newLeft, right.value - 50),
      );

      top.value = Math.max(
        displayedImage.offsetY,
        Math.min(newTop, bottom.value - 50),
      );
    },
  });

  const topRightGesture = usePanGesture({
    onActivate: () => {
      startRight.value = right.value;
      startTopRight.value = top.value;
    },

    onUpdate: (event) => {
      const newRight = startRight.value + event.translationX;
      const newTop = startTopRight.value + event.translationY;

      right.value = Math.min(
        displayedImage.offsetX + displayedImage.width,
        Math.max(newRight, left.value + 50),
      );

      top.value = Math.max(
        displayedImage.offsetY,
        Math.min(newTop, bottom.value - 50),
      );
    },
  });

  const bottomLeftGesture = usePanGesture({
    onActivate: () => {
      startLeftBottom.value = left.value;
      startBottomLeft.value = bottom.value;
    },

    onUpdate: (event) => {
      const newLeft = startLeftBottom.value + event.translationX;
      const newBottom = startBottomLeft.value + event.translationY;

      left.value = Math.max(
        displayedImage.offsetX,
        Math.min(newLeft, right.value - 50),
      );

      bottom.value = Math.min(
        displayedImage.offsetY + displayedImage.height,
        Math.max(newBottom, top.value + 50),
      );
    },
  });

  const bottomRightGesture = usePanGesture({
    onActivate: () => {
      startRightBottom.value = right.value;
      startBottomRight.value = bottom.value;
    },

    onUpdate: (event) => {
      const newRight = startRightBottom.value + event.translationX;
      const newBottom = startBottomRight.value + event.translationY;

      right.value = Math.min(
        displayedImage.offsetX + displayedImage.width,
        Math.max(newRight, left.value + 50),
      );

      bottom.value = Math.min(
        displayedImage.offsetY + displayedImage.height,
        Math.max(newBottom, top.value + 50),
      );
    },
  });

  const cropStyle = useAnimatedStyle(() => ({
    position: "absolute",
    left: left.value,
    top: top.value,
    width: right.value - left.value,
    height: bottom.value - top.value,
  }));

  const topRightHandleStyle = useAnimatedStyle(() => ({
    position: "absolute",
    left: right.value - 15,
    top: top.value - 15,
  }));

  const bottomLeftHandleStyle = useAnimatedStyle(() => ({
    position: "absolute",
    left: left.value - 15,
    top: bottom.value - 15,
  }));

  const bottomRightHandleStyle = useAnimatedStyle(() => ({
    position: "absolute",
    left: right.value - 15,
    top: bottom.value - 15,
  }));

  const handleStyle = useAnimatedStyle(() => ({
    position: "absolute",
    left: left.value - 15,
    top: top.value - 15,
  }));

  return (
    <View style={styles.container}>
      <Pressable onPress={onCancel}>
        <Text style={styles.backButton}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>Crop Document</Text>

      <View
        style={styles.imageContainer}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;

          setContainerSize({ width, height });
        }}
      >
        <Image
          source={{ uri: photoUri }}
          style={styles.image}
          resizeMode="contain"
        />
        {initialCrop && (
          <Animated.View style={[styles.cropRectangle, cropStyle]} />
        )}
        <GestureDetector gesture={topLeftGesture}>
          <Animated.View
            hitSlop={30}
            style={[styles.cropHandle, handleStyle]}
          />
        </GestureDetector>
        <GestureDetector gesture={topRightGesture}>
          <Animated.View
            hitSlop={30}
            style={[styles.cropHandle, topRightHandleStyle]}
          />
        </GestureDetector>
        <GestureDetector gesture={bottomLeftGesture}>
          <Animated.View
            hitSlop={30}
            style={[styles.cropHandle, bottomLeftHandleStyle]}
          />
        </GestureDetector>
        <GestureDetector gesture={bottomRightGesture}>
          <Animated.View
            hitSlop={30}
            style={[styles.cropHandle, bottomRightHandleStyle]}
          />
        </GestureDetector>
        {/* {containerSize && (
          <Text style={styles.dimensions}>
            Container: {containerSize.width.toFixed(0)} ×{" "}
            {containerSize.height.toFixed(0)}
          </Text>
        )} */}
      </View>

      {/* {displayedImage && (
        <View>
          <Text style={styles.dimensions}>
            Displayed: {displayedImage.width.toFixed(2)} ×{" "}
            {displayedImage.height.toFixed(2)}
          </Text>

          <Text style={styles.dimensions}>
            Offset X: {displayedImage.offsetX.toFixed(2)}
          </Text>

          <Text style={styles.dimensions}>
            Offset Y: {displayedImage.offsetY.toFixed(2)}
          </Text>

          <Text style={styles.dimensions}>
            Scale: {displayedImage.scale.toFixed(4)}
          </Text>
        </View>
      )} */}

      {/* {imageSize && (
        <Text style={styles.dimensions}>
          Original size: {imageSize.width} × {imageSize.height}
        </Text>
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 20,
  },

  backButton: {
    color: "#fff",
    fontSize: 18,
    marginTop: 30,
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 20,
  },

  imageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  dimensions: {
    color: "#fff",
    textAlign: "center",
    marginVertical: 15,
  },
  cropRectangle: {
    position: "absolute",
    borderWidth: 2,
    borderColor: "#00E5FF",
    backgroundColor: "rgba(0, 229, 255, 0.08)",
  },
  cropHandle: {
    position: "absolute",
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#00E5FF",
    borderWidth: 3,
    borderColor: "#fff",
  },
});
