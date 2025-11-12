import React, { useEffect, useState } from 'react';
import { View, FlatList, Button, StyleSheet } from 'react-native';
import { supabase } from '../lib/supabase';
import PostCard from '../components/PostCard';
import { useAuth } from '../contexts/AuthContext';

export default function Feed({ navigation }) {
  const [posts, setPosts] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    fetchPosts();

    const subscription = supabase
      .channel('posts-ch')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, payload => {
        fetchPosts();
      })
      .subscribe();

    return () => supabase.removeChannel(subscription);
  }, []);

  async function fetchPosts() {
    const { data, error } = await supabase
      .from('posts')
      .select('*, profiles:profiles(id, full_name, avatar_url)')
      .order('created_at', { ascending: false });
    if (error) { console.warn(error); return; }
    setPosts(data || []);
  }

  return (
    <View style={{ flex:1 }}>
      <View style={styles.topBar}>
        <Button title="New" onPress={() => navigation.navigate('CreatePost')} />
        <Button title="Profile" onPress={() => navigation.navigate('Profile')} />
      </View>

      <FlatList data={posts} keyExtractor={i => i.id} renderItem={({ item }) => <PostCard post={item} />} />
    </View>
  );
}
const styles = StyleSheet.create({ topBar:{ flexDirection:'row', justifyContent:'space-between', padding:12 } });
