import { StyleSheet, View } from "react-native";
import { GestureDetector, usePanGesture } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

export default function GestureDemo() {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);

  const panGesture = usePanGesture({
    onActivate: () => {
      translateX.value = offsetX.value;
      translateY.value = offsetY.value;
    },

    onUpdate: (event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    },

    onDeactivate: () => {
      offsetX.value = translateX.value;
      offsetY.value = translateY.value;
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <View style={styles.container}>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.box, animatedStyle]} />
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eee",
  },

  box: {
    width: 100,
    height: 100,
    backgroundColor: "#2563eb",
    borderRadius: 12,
  },
});
