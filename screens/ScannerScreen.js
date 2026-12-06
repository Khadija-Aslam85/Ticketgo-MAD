import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import events from '../data/events.json';
import { SAMPLE_TICKETS } from '../data/staticData';
import { colors } from '../theme';

export default function ScannerScreen() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState(null); // null, or { color, title, message }

  // Checks the typed code against the sample tickets.
  // Stage 3 uses this same check for the camera scan, with real saved tickets.
  function verify() {
    const ticket = SAMPLE_TICKETS.find((t) => t.code === code.trim().toUpperCase());

    if (!ticket) {
      setResult({ color: colors.bad, title: 'Not found', message: 'This code is not a ticket.' });
    } else if (ticket.used) {
      setResult({ color: colors.bad, title: 'Already used', message: 'This ticket was scanned before.' });
    } else {
      const event = events.find((e) => e.id === ticket.eventId);
      setResult({ color: colors.free, title: 'Valid ticket', message: event.title + ', seat ' + ticket.seat });
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Stage 3 puts the camera here */}
      <View style={styles.cameraBox}>
        <Text style={styles.cameraText}>Camera view</Text>
        <Text style={styles.cameraSub}>Added in stage 3</Text>
      </View>

      <Text style={styles.label}>Or type the ticket code</Text>
      <TextInput
        style={styles.input}
        value={code}
        onChangeText={setCode}
        placeholder="TG-1-A1-K3F9"
        placeholderTextColor={colors.muted}
        autoCapitalize="characters"
        autoCorrect={false}
      />
      <TouchableOpacity style={styles.button} onPress={verify}>
        <Text style={styles.buttonText}>Verify</Text>
      </TouchableOpacity>

      {result && (
        <View style={[styles.result, { backgroundColor: result.color }]}>
          <Text style={styles.resultTitle}>{result.title}</Text>
          <Text style={styles.resultMessage}>{result.message}</Text>
        </View>
      )}

      <Text style={styles.hint}>
        Try: TG-1-A1-K3F9 (valid), TG-1-A2-M7X2 (already used), or anything else (not found)
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  cameraBox: {
    height: 220,
    backgroundColor: colors.primary,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  cameraText: { color: colors.white, fontSize: 18, fontWeight: '600' },
  cameraSub: { color: colors.accent, fontSize: 13, marginTop: 4 },
  label: { fontSize: 14, color: colors.muted, marginBottom: 6 },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
  },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '600' },
  result: { borderRadius: 14, padding: 20, marginTop: 20, alignItems: 'center' },
  resultTitle: { color: colors.white, fontSize: 22, fontWeight: '700', marginBottom: 4 },
  resultMessage: { color: colors.white, fontSize: 15, textAlign: 'center' },
  hint: { fontSize: 12, color: colors.muted, marginTop: 20, textAlign: 'center' },
});
