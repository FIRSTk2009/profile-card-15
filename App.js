import { StyleSheet, Text, View, Image, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={require('./assets/Okarun.jpg')} style={styles.photo} />
      <Text style={styles.name}>Akkaradech Pongsamung</Text>
      <Text style={styles.subInfo}>First · ปวช.2 · Information Technology Department</Text>
      <Text style={styles.hobby}> เล่นเกม</Text>
      <Text style={styles.hobby}> ฟังเพลง</Text>
      <Text style={styles.hobby}> เล่นกีตาร์</Text>

      <Button title="ทักทาย" color="#2563EB" onPress={() => Alert.alert(' สวัสดี')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#9bf5c8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#2563EB',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  subInfo: {
    fontSize: 15,
    color: '#4B5563',
    textAlign: 'center',
  },
  hobby: {
    fontSize: 16,
    color: '#1F2937',
  },
});