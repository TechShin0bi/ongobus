import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import Icon from '@components/common/Icon';
import { IconButton } from '@components/common/IconButton';
import Card from '@components/common/Card';

type RootStackParamList = {};

interface Ticket {
  id: string;
  bookingRef: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  busType: string;
  seatNumber: string;
  price: number;
  date: string;
}

interface TimeRemaining {
  hours: number;
  minutes: number;
  seconds: number;
  status: string;
  statusColor: string;
}

const mockTicket: Ticket = {
  id: 'tkt-12345',
  bookingRef:
    'ONGO' +
    Math.floor(Math.random() * 1000000)
      .toString()
      .padStart(6, '0'),
  from: 'New York',
  to: 'Boston',
  departureTime: '08:00 AM',
  arrivalTime: '12:30 PM',
  duration: '4h 30m',
  busType: 'Luxury',
  seatNumber: '12A',
  price: 49.99,
  date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
};

const TicketDetailScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const ticket = mockTicket;

  const [timeRemaining, setTimeRemaining] = React.useState<TimeRemaining>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    status: 'On Time',
    statusColor: '#22C55E',
  });

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

  const calculateTimeRemaining = () => {
    const now = new Date();
    const [time, period] = ticket.departureTime.split(' ');
    let [h, m] = time.split(':').map(Number);

    if (period === 'PM' && h < 12) h += 12;
    if (period === 'AM' && h === 12) h = 0;

    const departure = new Date(ticket.date);
    departure.setHours(h, m, 0, 0);

    const diff = departure.getTime() - now.getTime();

    let status = 'On Time';
    let statusColor = '#22C55E';

    if (diff <= 0) {
      status = 'Missed';
      statusColor = '#9CA3AF';
    } else if (diff <= 10 * 60 * 1000) {
      status = 'Hurry Up';
      statusColor = '#EF4444';
    } else if (diff <= 30 * 60 * 1000) {
      status = 'Soon';
      statusColor = '#F59E0B';
    }

    setTimeRemaining({
      hours: Math.max(0, Math.floor(diff / 3600000)),
      minutes: Math.max(0, Math.floor((diff % 3600000) / 60000)),
      seconds: Math.max(0, Math.floor((diff % 60000) / 1000)),
      status,
      statusColor,
    });
  };

  useEffect(() => {
    const timer = setInterval(calculateTimeRemaining, 1000);
    calculateTimeRemaining();
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <IconButton
          icon={<Icon library="ionicon" name="chevron-back" size={24} />}
          onPress={() => navigation.goBack()}
        />
        <Text style={styles.headerTitle}>Ticket</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.page}>
        {/* TICKET CARD */}
        <View style={styles.ticketCard}>
          {/* Booking ref */}
          <View style={styles.bookingHeader}>
            <Text style={styles.bookingLabel}>Booking Reference</Text>
            <Text style={styles.bookingRef}>{ticket.bookingRef}</Text>
          </View>

          {/* Image */}
          <View style={styles.imageWrapper}>
            <View style={styles.imagePlaceholder} />
          </View>

          {/* Transporter */}
          <View style={styles.transporterRow}>
            <View style={styles.logo} />
            <Text style={styles.transporterName}>Great Transporters</Text>
          </View>

          {/* Route */}
          <View style={styles.routeRow}>
            <Icon
              library="material"
              name="directions-bus"
              size={18}
              color="#6B7280"
            />
            <Text style={styles.routeText}>
              {ticket.from} → {ticket.to}
            </Text>
          </View>

          {/* Departure / Arrival */}
          <View style={styles.timeGrid}>
            <View style={styles.timeBlock}>
              <Text style={styles.timeLabel}>Departure</Text>
              <Text style={styles.timeValue}>{ticket.departureTime}</Text>
              <Text style={styles.dateText}>23 July 2024</Text>
              <Text style={styles.placeText}>Accra Terminal</Text>
            </View>

            <View style={styles.timeBlock}>
              <Text style={styles.timeLabel}>Arrival</Text>
              <Text style={styles.timeValue}>{ticket.arrivalTime}</Text>
              <Text style={styles.dateText}>23 July 2024</Text>
              <Text style={styles.placeText}>Kumasi Main St.</Text>
            </View>
          </View>

          {/* Passengers */}
          <Text style={styles.sectionTitle}>Passengers</Text>
          <View style={styles.passengerRow}>
            <View style={styles.passengerChip}>
              <Text style={styles.passengerText}>Aisha Mensah</Text>
            </View>
            <View style={styles.passengerChip}>
              <Text style={styles.passengerText}>Kwame Nkrumah</Text>
            </View>
          </View>

          {/* Status */}
          <View style={styles.statusRow}>
            <View style={styles.statusPill}>
              <Text style={styles.statusText}>On Time</Text>
            </View>

            <Text style={styles.countdownText}>Departs in 01:15:30</Text>
          </View>
        </View>

        {/* ACTIONS CARD */}
        <View style={styles.actionCard}>
          <ActionItem icon="share-outline" label="Share Ticket" />
          <ActionItem icon="download-outline" label="Download" />
          <ActionItem icon="calendar-outline" label="Add to Calendar" />
        </View>
      </ScrollView>
    </View>
  );
};

const Info = ({ label, value, mono, highlight }: any) => (
  <View style={styles.info}>
    <Text style={styles.label}>{label}</Text>
    <Text
      style={[
        styles.value,
        mono && { fontFamily: 'monospace' },
        highlight && { color: '#22C55E' },
      ]}
    >
      {value}
    </Text>
  </View>
);

const ActionItem = ({ icon, label }: { icon: string; label: string }) => (
  <View style={styles.actionItem}>
    <Icon library="ionicon" name={icon} size={26} color="#6366F1" />
    <Text style={styles.actionLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  content: { padding: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
  },
  page: {
    padding: 16,
    backgroundColor: '#F6F7FB',
  },

  ticketCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
  },

  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },
  bookingLabel: {
    color: '#6B7280',
    fontSize: 14,
  },
  bookingRef: {
    fontWeight: '700',
    fontSize: 16,
  },

  imageWrapper: {
    alignItems: 'center',
    marginVertical: 16,
  },
  imagePlaceholder: {
    width: 160,
    height: 160,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
  },

  transporterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#000',
  },
  transporterName: {
    fontSize: 18,
    fontWeight: '700',
  },

  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  routeText: {
    color: '#6B7280',
    fontSize: 15,
  },

  timeGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  timeBlock: {
    width: '48%',
  },
  timeLabel: {
    color: '#6B7280',
    marginBottom: 6,
  },
  timeValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  dateText: {
    color: '#6B7280',
    marginTop: 2,
  },
  placeText: {
    color: '#6B7280',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },

  passengerRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  passengerChip: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  passengerText: {
    fontWeight: '500',
  },

  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: '#EEE',
    paddingTop: 12,
  },
  statusPill: {
    backgroundColor: '#E9F9EF',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: '#22C55E',
    fontWeight: '600',
  },
  countdownText: {
    color: '#6366F1',
    fontWeight: '600',
  },

  actionCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionItem: {
    alignItems: 'center',
    gap: 6,
  },
  actionLabel: {
    color: '#6B7280',
    fontSize: 13,
  },

  info: { width: '48%' },
  label: { fontSize: 12, color: '#6B7280' },
  value: { fontSize: 14, fontWeight: '600' },
});

export default TicketDetailScreen;
