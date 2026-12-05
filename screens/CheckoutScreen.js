import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme';

export default function CheckoutScreen({ route, navigation }) {
  const { event, seats } = route.params;
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const total = seats.length * event.price;

  function confirmBooking() {
    if (name.trim() === '') {
      setError('Enter your name');
      return;
    }
    setError('');
    // Stage 1: no saving yet. Stage 2 will save the tickets here.
    setConfirmed(true);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.info}>{event.date}</Text>
        <Text style={styles.info}>{event.venue}</Text>

        <View style={styles.line} />

        <Text style={styles.label}>Seats</Text>
        <Text style={styles.value}>{seats.join(', ')}</Text>

        <Text style={styles.label}>Price</Text>
        <Text style={styles.value}>
          {seats.length} x Rs. {event.price}
        </Text>

        <View style={styles.line} />

        <Text style={styles.total}>Total: Rs. {total}</Text>
      </View>

      {confirmed ? (
        <View style={styles.successBox}>
          <Text style={styles.successTitle}>Booking confirmed</Text>
          <Text style={styles.successText}>
            Thank you, {name.trim()}. Your {seats.length === 1 ? 'ticket is' : 'tickets are'} ready.
          </Text>
          <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('MyTickets')}>
            <Text style={styles.buttonText}>View my tickets</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <Text style={styles.label}>Your name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Full name"
            placeholderTextColor={colors.muted}
          />
          {error !== '' && <Text style={styles.error}>{error}</Text>}

          <TouchableOpacity style={styles.button} onPress={confirmBooking}>
            <Text style={styles.buttonText}>Confirm</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 20,
  },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 6 },
  info: { fontSize: 14, color: colors.muted, marginBottom: 2 },
  line: { height: 1, backgroundColor: colors.border, marginVertical: 12 },
  label: { fontSize: 13, color: colors.muted, marginBottom: 4 },
  value: { fontSize: 16, color: colors.text, marginBottom: 10 },
  total: { fontSize: 18, fontWeight: '700', color: colors.primary },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: colors.text,
  },
  error: { color: colors.bad, fontSize: 13, marginTop: 6 },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '600' },
  successBox: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.free,
    padding: 16,
  },
  successTitle: { fontSize: 18, fontWeight: '700', color: colors.free, marginBottom: 6 },
  successText: { fontSize: 15, color: colors.text },
});
