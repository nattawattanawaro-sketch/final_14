import { View, Text, StyleSheet, Image } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://cdn.cdnstep.com/tK44c3I5jEXR73rCcqHV/0-1.png",
        }}
        style={styles.avatar}
      />

      <Text style={styles.name}>User Profile 🐱</Text>
      <Text style={styles.bio}>Welcome to Mini Twitter</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: "#1DA1F2",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
  bio: {
    fontSize: 16,
    color: "gray",
    marginTop: 5,
  },
});
