import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";

type Post = {
  id: number;
  text: string;
  image?: string;
  likes: number;
  reposts: number;
};

export default function FeedScreen() {
  const [text, setText] = useState("");
  const [image, setImage] = useState<string | undefined>();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    loadPosts();
  }, []);

  useEffect(() => {
    savePosts();
  }, [posts]);

  const savePosts = async () => {
    await AsyncStorage.setItem("POSTS", JSON.stringify(posts));
  };

  const loadPosts = async () => {
    const data = await AsyncStorage.getItem("POSTS");
    if (data) setPosts(JSON.parse(data));
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const addPost = () => {
    if (text.trim() === "") return;

    const newPost: Post = {
      id: Date.now(),
      text,
      image,
      likes: 0,
      reposts: 0,
    };

    setPosts([newPost, ...posts]);
    setText("");
    setImage(undefined);
  };

  const likePost = (id: number) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, likes: p.likes + 1 } : p
      )
    );
  };

  const repostPost = (id: number) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, reposts: p.reposts + 1 } : p
      )
    );
  };

  const deletePost = (id: number) => {
    Alert.alert("ลบโพสต์", "ต้องการลบโพสต์นี้ใช่ไหม?", [
      { text: "ยกเลิก" },
      {
        text: "ลบ",
        onPress: () => {
          setPosts(posts.filter((p) => p.id !== id));
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini Twitter</Text>

      <Text style={{ marginBottom: 10 }}>
        จำนวนโพสต์ทั้งหมด: {posts.length}
      </Text>

      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="คุณกำลังคิดอะไรอยู่..."
        style={styles.input}
      />

      <TouchableOpacity style={styles.imageBtn} onPress={pickImage}>
        <Ionicons name="image" size={20} color="white" />
        <Text style={{ color: "white", marginLeft: 5 }}>
          เพิ่มรูปภาพ
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.postBtn} onPress={addPost}>
        <Text style={{ color: "white" }}>โพสต์</Text>
      </TouchableOpacity>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.postText}>{item.text}</Text>

            {item.image && (
              <Image source={{ uri: item.image }} style={styles.image} />
            )}

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => likePost(item.id)}
              >
                <Ionicons name="heart" size={22} color="red" />
                <Text style={styles.count}>{item.likes}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => repostPost(item.id)}
              >
                <Ionicons name="repeat" size={22} color="green" />
                <Text style={styles.count}>{item.reposts}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => deletePost(item.id)}
              >
                <Ionicons name="trash" size={22} color="gray" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "white",
  },
  postBtn: {
    backgroundColor: "#1DA1F2",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  imageBtn: {
    backgroundColor: "#888",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  postText: {
    fontSize: 16,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginTop: 10,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  count: {
    marginLeft: 5,
    fontSize: 16,
  },
});
