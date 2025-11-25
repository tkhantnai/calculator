import React from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';

const fetchWorkouts = async () => {
  const { data } = await api.get('/workouts/list');
  return data;
};

const fetchRecommended = async () => {
  const { data } = await api.get('/workouts/recommended');
  return data;
};

export const WorkoutsScreen = () => {
  const queryClient = useQueryClient();
  const { data: workouts } = useQuery({ queryKey: ['workouts'], queryFn: fetchWorkouts });
  const { data: recommended } = useQuery({ queryKey: ['recommended'], queryFn: fetchRecommended });
  const completeMutation = useMutation({
    mutationFn: (videoId: string) => api.post('/workouts/complete', { videoId }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['streak'] })
  });

  return (
    <FlatList
      data={[...(recommended?.recommended || []), ...(workouts || [])]}
      keyExtractor={(item) => item._id || item.youtubeId}
      renderItem={({ item }) => (
        <View style={{ padding: 12, borderBottomWidth: 1 }}>
          <Text style={{ fontSize: 18 }}>{item.title}</Text>
          <Text>{item.description}</Text>
          <Text>Tags: {(item.tags || []).join(', ')}</Text>
          <Button title="Watch" onPress={() => {}} />
          <Button title="Mark as Done" onPress={() => completeMutation.mutate(item._id)} />
        </View>
      )}
      ListHeaderComponent={() => (
        <View style={{ padding: 12 }}>
          <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Recommended for you</Text>
          <Text>// Embedded YouTube player should open via WebView; WearOS sync is Android-only.</Text>
        </View>
      )}
    />
  );
};
