import { useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import events from '../data/events.json';
import { SAMPLE_TICKETS } from '../data/staticData';
import { colors } from '../theme';

// Find the event that a ticket belongs to
function getEvent(eventId) {
  return events.find((e) => e.id === eventId);
}

export default function MyTicketsScreen({ navigation }) {
  const tickets = SAMPLE_TICKETS;
  const [openTicket, setOpenTicket] = useState(null); // ticket shown in the big QR popup

  // Empty state
  if (tickets.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyTitle}>No tickets yet</Text>
        <Text style={styles.emptyText}>Book a seat and your QR ticket will appear here.</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.popTo('Home')}>
          <Text style={styles.buttonText}>Browse events</Text>
        </TouchableOpacity>
      </View>
    );
  }

  function renderTicket({ item }) {
    const event = getEvent(item.eventId);
    return (
      <TouchableOpacity style={styles.card} onPress={() => setOpenTicket(item)}>
        <View style={styles.cardLeft}>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <Text style={styles.info}>{event.date}</Text>
          <Text style={styles.seat}>Seat {item.seat}</Text>
          <Text style={styles.code}>{item.code}</Text>
          {item.used && (
            <View style={styles.usedBadge}>
              <Text style={styles.usedText}>Used</Text>
            </View>
          )}
        </View>
        <QRCode value={item.code} size={84} />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tickets}
        keyExtractor={(item) => item.id}
        renderItem={renderTicket}
        contentContainerStyle={styles.list}
      />

      {/* Big QR popup */}
      <Modal visible={openTicket !== null} transparent animationType="fade" onRequestClose={() => setOpenTicket(null)}>
        <View style={styles.overlay}>
          {openTicket && (
            <View style={styles.popup}>
              <Text style={styles.popupTitle}>{getEvent(openTicket.eventId).title}</Text>
              <Text style={styles.seat}>Seat {openTicket.seat}</Text>
              <View style={styles.bigQr}>
                <QRCode value={openTicket.code} size={240} />
              </View>
              <Text style={styles.code}>{openTicket.code}</Text>
              <TouchableOpacity style={styles.button} onPress={() => setOpenTicket(null)}>
                <Text style={styles.buttonText}>Close</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16, paddingBottom: 32 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 12,
  },
  cardLeft: { flex: 1, paddingRight: 12 },
  eventTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 4 },
  info: { fontSize: 13, color: colors.muted, marginBottom: 6 },
  seat: { fontSize: 15, fontWeight: '600', color: colors.primary },
  code: { fontSize: 12, color: colors.muted, marginTop: 4 },
  usedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.bad,
    borderRadius: 999,
    paddingVertical: 2,
    paddingHorizontal: 10,
    marginTop: 8,
  },
  usedText: { color: colors.white, fontSize: 12, fontWeight: '600' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: colors.text, marginBottom: 6 },
  emptyText: { fontSize: 14, color: colors.muted, textAlign: 'center' },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
  },
  buttonText: { color: colors.white, fontSize: 16, fontWeight: '600' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  popup: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: '100%',
  },
  popupTitle: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: 4 },
  bigQr: { marginVertical: 16 },
});
