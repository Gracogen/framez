import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function PostCard({ post }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: post.profiles?.avatar_url }} style={styles.avatar} />
        <View>
          <Text style={styles.author}>{post.profiles?.full_name || post.author_id}</Text>
          <Text style={styles.time}>{new Date(post.created_at).toLocaleString()}</Text>
        </View>
      </View>
      <Text style={{ marginTop:8 }}>{post.content}</Text>
      {post.image_url ? <Image source={{ uri: post.image_url }} style={styles.image} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card:{ backgroundColor:'#fff', padding:12, margin:8, borderRadius:8, elevation:1 },
  header:{ flexDirection:'row', alignItems:'center' },
  avatar:{ width:40, height:40, borderRadius:20, marginRight:8, backgroundColor:'#ddd' },
  author:{ fontWeight:'700' }, time:{ fontSize:12, color:'#666' },
  image:{ width:'100%', height:220, marginTop:8, borderRadius:8 }
});
