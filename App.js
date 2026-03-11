import { StyleSheet, Text, View } from 'react-native';

const BgImage = require("../assets/bg.png");

export default function App() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.text}>This is react native app</Text>
      <View style={styles.imageContainer}>
        <ImageViewer imageSource={BgImage} />
      </View>
      <View style={styles.footerContainer}>
        <Button label="Press Me" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    marginTop: 20,
  },
  imageContainer: {
    flex: 1,
    paddingTop: 58,
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: "center",
  }
})
