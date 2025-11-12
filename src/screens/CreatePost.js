import React, { useState } from 'react';
import { View, TextInput, Button, Image, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function CreatePost({ navigation }) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [uploading, setUploading] = useState(false);

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) { Alert.alert('Permission required'); return; }
    const res = await ImagePicker.launchImageLibraryAsync({ quality:0.7 });
    if (!res.cancelled) setImageUri(res.uri);
  };

  const uploadImage = async (uri) => {
    try {
      setUploading(true);
      const fileInfo = await FileSystem.getInfoAsync(uri);
      const ext = uri.split('.').pop();
      const fileName = `${Date.now()}.${ext}`;
      // fetch blob from uri
      const response = await fetch(uri);
      const blob = await response.blob();
      const { error: upError } = await supabase.storage.from('post-images').upload(fileName, blob, { contentType: blob.type });
      if (upError) throw upError;
      const { data } = supabase.storage.from('post-images').getPublicUrl(fileName);
      return data.publicUrl;
    } finally { setUploading(false); }
  };

  const handlePost = async () => {
    if (!content.trim() && !imageUri) { Alert.alert('Validation', 'Add text or image'); return; }
    let image_url = null;
    if (imageUri) {
      image_url = await uploadImage(imageUri);
    }
    const author_id = user.id;
    const { error } = await supabase.from('posts').insert([{ author_id, content, image_url }]);
    if (error) { Alert.alert('Error', error.message); return; }
    Alert.alert('Posted', 'Your post was published');
    navigation.goBack();
  };

  return (
    <View style={{ flex:1, padding:12 }}>
      <TextInput placeholder="What's happening?" value={content} onChangeText={setContent} style={styles.input} multiline />
      {imageUri && <Image source={{ uri: imageUri }} style={{ height:200, borderRadius:8 }} />}
      <View style={{ flexDirection:'row', justifyContent:'space-between', marginTop:12 }}>
        <Button title="Pick image" onPress={pickImage} />
        <Button title={uploading ? 'Posting...' : 'Post'} onPress={handlePost} disabled={uploading} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({ input:{ minHeight:120, borderWidth:1, padding:12, borderRadius:8 }});
