import { useState } from 'react';
import {
  View,
  Button,
  StyleSheet,
  TextInput,
  Alert,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const [employeeName, setEmployeeName] = useState('');

  const handleSubmit = () => {
    const trimmedName = employeeName.trim();

    if (trimmedName === '') {
      Alert.alert('Error', 'Employee name is required');
    } else {
      Alert.alert('Success', `Employee Name: ${trimmedName}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employee Form</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter employee name"
        value={employeeName}
        onChangeText={setEmployeeName}
      />

      <Button
        title="Submit"
        onPress={handleSubmit}
        disabled={employeeName.trim() === ''}
      />

      <View style={{ marginTop: 16 }}>
        <Button
          title="View Employees"
          onPress={() => router.push('/employees')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 8,
    marginBottom: 12,
  },
});
