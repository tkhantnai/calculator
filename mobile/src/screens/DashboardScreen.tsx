import React from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

const fetchDashboard = async () => {
  const { data } = await api.get('/health/dashboard');
  return data;
};

export const DashboardScreen = ({ navigation }: any) => {
  const { data, refetch, isFetching } = useQuery({ queryKey: ['dashboard'], queryFn: fetchDashboard });
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Dashboard</Text>
      <Text>Heart Rate: {data?.heartRate ?? '—'} bpm</Text>
      <Text>Steps Today: {data?.stepsToday ?? 0}</Text>
      <Text>Calories Burned: {data?.caloriesBurnedToday ?? 0}</Text>
      <Text>Calories Intake: {data?.caloriesIntakeToday ?? 0}</Text>
      <Button title={isFetching ? 'Refreshing...' : 'Refresh'} onPress={() => refetch()} />
      <View style={{ marginTop: 16 }}>
        <Button title="Go to Workouts" onPress={() => navigation.navigate('Workouts')} />
      </View>
    </ScrollView>
  );
};
