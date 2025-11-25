import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';

const fetchMe = async () => {
  const { data } = await api.get('/users/me');
  return data;
};

export const ProfileScreen = () => {
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ['me'], queryFn: fetchMe });
  const [tagsInput, setTagsInput] = useState('');
  const updateTags = useMutation({
    mutationFn: (tags: string[]) => api.patch('/users/me/tags', { tags }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['me'] })
  });
  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 22 }}>Profile</Text>
      <Text>Name: {data?.name}</Text>
      <Text>Medical Tags: {(data?.medicalTags || []).join(', ')}</Text>
      <TextInput
        placeholder="Add comma separated tags"
        value={tagsInput}
        onChangeText={setTagsInput}
        style={{ borderWidth: 1, marginVertical: 8 }}
      />
      <Button title="Update Tags" onPress={() => updateTags.mutate(tagsInput.split(',').map((t) => t.trim()).filter(Boolean))} />
      <Text style={{ marginTop: 16 }}>
        // Health Connect sync happens on Android; background frequency depends on OS power policies.
      </Text>
    </View>
  );
};
