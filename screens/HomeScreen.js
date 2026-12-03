import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import events from '../data/events.json';
import { colors } from '../theme';

export default function HomeScreen({ navigation }) {
  // One card in the list
  function renderEvent({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate('EventDetails', { event: item })}
      >
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.info}>{item.date}</Text>
        <Text style={styles.info}>{item.venue}</Text>
        <View style={styles.priceTag}>
          <Text style={styles.priceText}>Rs. {item.price}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <FlatList
      data={events}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderEvent}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.mainButton} onPress={() => navigation.navigate('MyTickets')}>
            <Text style={styles.mainButtonText}>My Tickets</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.scanButton} onPress={() => navigation.navigate('Scanner')}>
            <Text style={styles.scanButtonText}>Scan</Text>
          </TouchableOpacity>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 32 },
  buttonRow: { flexDirection: 'row', marginBottom: 16 },
  mainButton: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 8,
  },
  mainButtonText: { color: colors.white, fontWeight: '600', fontSize: 15 },
  scanButton: {
    flex: 1,
    backgroundColor: colors.accent,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginLeft: 8,
  },
  scanButtonText: { color: colors.accentText, fontWeight: '600', fontSize: 15 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: { fontSize: 18, fontWeight: '600', color: colors.text, marginBottom: 6 },
  info: { fontSize: 14, color: colors.muted, marginBottom: 2 },
  priceTag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginTop: 10,
  },
  priceText: { color: colors.accentText, fontWeight: '600', fontSize: 13 },
});
