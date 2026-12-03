import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TAKEN_SEATS } from '../data/staticData';
import { colors } from '../theme';

// Builds the seat labels row by row: [['A1','A2',...], ['B1','B2',...], ...]
function buildSeatGrid(rows, seatsPerRow) {
  const grid = [];
  for (let r = 0; r < rows; r++) {
    const letter = String.fromCharCode(65 + r); // 65 is "A"
    const row = [];
    for (let n = 1; n <= seatsPerRow; n++) {
      row.push(letter + n);
    }
    grid.push(row);
  }
  return grid;
}

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;
  const [selectedSeats, setSelectedSeats] = useState([]);

  const takenSeats = TAKEN_SEATS[event.id] || [];
  const grid = buildSeatGrid(event.rows, event.seatsPerRow);
  const total = selectedSeats.length * event.price;

  // Select a seat, or unselect it if it is already selected
  function toggleSeat(seat) {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  }

  function goToCheckout() {
    navigation.navigate('Checkout', { event, seats: selectedSeats });
  }

  function seatColor(seat) {
    if (takenSeats.includes(seat)) return colors.taken;
    if (selectedSeats.includes(seat)) return colors.selected;
    return colors.free;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.info}>{event.date}</Text>
      <Text style={styles.info}>{event.venue}</Text>
      <Text style={styles.price}>Rs. {event.price} per seat</Text>

      <Text style={styles.heading}>Choose your seats</Text>
      <View style={styles.screenBar}>
        <Text style={styles.screenBarText}>STAGE</Text>
      </View>

      {grid.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          <Text style={styles.rowLetter}>{String.fromCharCode(65 + rowIndex)}</Text>
          {row.map((seat) => {
            const isTaken = takenSeats.includes(seat);
            return (
              <TouchableOpacity
                key={seat}
                disabled={isTaken}
                onPress={() => toggleSeat(seat)}
                style={[styles.seat, { backgroundColor: seatColor(seat) }]}
              >
                <Text style={styles.seatText}>{seat}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}

      <View style={styles.legend}>
        <LegendItem color={colors.free} label="Free" />
        <LegendItem color={colors.taken} label="Taken" />
        <LegendItem color={colors.selected} label="Selected" />
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          Selected: {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'none'}
        </Text>
        <Text style={styles.summaryTotal}>Total: Rs. {total}</Text>
      </View>

      <TouchableOpacity
        style={[styles.bookButton, selectedSeats.length === 0 && styles.bookButtonOff]}
        onPress={selectedSeats.length > 0 ? goToCheckout : undefined}
      >
        <Text style={styles.bookButtonText}>
          {selectedSeats.length > 0 ? 'Book' : 'Select a seat to book'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Small coloured square with a label, used under the seat grid
function LegendItem({ color, label }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendBox, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 6 },
  info: { fontSize: 14, color: colors.muted, marginBottom: 2 },
  price: { fontSize: 15, fontWeight: '600', color: colors.primary, marginTop: 6 },
  heading: { fontSize: 16, fontWeight: '600', color: colors.text, marginTop: 20, marginBottom: 10 },
  screenBar: {
    backgroundColor: colors.border,
    borderRadius: 6,
    paddingVertical: 4,
    alignItems: 'center',
    marginBottom: 12,
    marginLeft: 22,
  },
  screenBarText: { fontSize: 11, color: colors.muted, letterSpacing: 2 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  rowLetter: { width: 22, fontSize: 13, fontWeight: '600', color: colors.muted },
  seat: {
    flex: 1,
    height: 38,
    marginHorizontal: 2,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seatText: { color: colors.white, fontSize: 11, fontWeight: '600' },
  legend: { flexDirection: 'row', justifyContent: 'center', marginTop: 14 },
  legendItem: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 10 },
  legendBox: { width: 14, height: 14, borderRadius: 3, marginRight: 6 },
  legendText: { fontSize: 13, color: colors.muted },
  summary: {
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginTop: 18,
  },
  summaryText: { fontSize: 14, color: colors.text, marginBottom: 4 },
  summaryTotal: { fontSize: 17, fontWeight: '700', color: colors.primary },
  bookButton: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
  },
  bookButtonOff: { backgroundColor: colors.taken },
  bookButtonText: { color: colors.white, fontSize: 16, fontWeight: '600' },
});
