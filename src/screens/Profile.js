import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, Button, StyleSheet } from 'react-native';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { user, profile, signOut } = useAuth();
  const [posts, setPosts] = useState([]);

  useEffect(() => { if (user) fetchUserPosts(); }, [user]);

  const fetchUserPosts = async () => {
    const { data, error } = await supabase.from('posts').select('*').eq('author_id', user.id).order('created_at', { ascending: false });
    if (!error) setPosts(data || []);
  };

  return (
    <View style={{ flex:1 }}>
      <View style={styles.header}>
        <Image source={{ uri: profile?.avatar_url }} style={styles.avatar} />
        <Text style={styles.name}>{profile?.full_name || user?.email}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Button title="Logout" onPress={() => signOut()} />
      </View>

      <Text style={{ marginLeft:12, marginTop:12, fontSize:18 }}>My posts</Text>
      <FlatList data={posts} keyExtractor={i => i.id} renderItem={({ item }) => <PostCard post={{ ...item, profiles: profile }} />} />
    </View>
  );
}
const styles = StyleSheet.create({
  header:{ padding:12, alignItems:'center' },
  avatar:{ width:80, height:80, borderRadius:40, backgroundColor:'#ddd' },
  name:{ fontSize:20, marginTop:8, fontWeight:'700' },
  email:{ color:'#666' }
});
