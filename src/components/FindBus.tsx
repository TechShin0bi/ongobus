import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Dimensions, 
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import Icon from './common/Icon';

export type SearchData = {
  from: string;
  to: string;
  date: Date|string;
  time: Date;
  passengers: string;
};

type FindBusProps = {
  onSearch?: (searchData: SearchData) => void;
};


const { width } = Dimensions.get('window');

const FindBus: React.FC<FindBusProps> = ({ onSearch }) => {
  const [from, setFrom] = useState<string>('');
  const [to, setTo] = useState<string>('');
  const [date, setDate] = useState<Date>(new Date());
  const [time, setTime] = useState<Date>(new Date());
  const [passengers, setPassengers] = useState<string>('1');
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [showTimePicker, setShowTimePicker] = useState<boolean>(false);

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(false);
    setDate(currentDate);
  };

  const onTimeChange = (event: DateTimePickerEvent, selectedTime?: Date) => {
    const currentTime = selectedTime || time;
    setShowTimePicker(false);
    setTime(currentTime);
  };

  const handleSearch = () => {
    const searchData: SearchData = {
      from,
      to,
      date,
      time,
      passengers
    };
    
    if (onSearch) {
      onSearch(searchData);
    }
    
    console.log('Search data:', {
      ...searchData,
      date: date.toDateString(),
      time: time.toTimeString(),
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find Bus</Text>
      
      {/* From and To Inputs */}
      <View style={styles.locationContainer}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>From</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter departure location"
            value={from}
            onChangeText={(text: string) => setFrom(text)}
          />
        </View>
        
        <View style={styles.iconContainer}>
          <Icon
          library='ant-design'
          name="swap" size={24} color="#666" />
        </View>
        
        <View style={[styles.inputContainer, {flex: 1}]}>
          <Text style={styles.label}>To</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter destination"
            value={to}
            onChangeText={(text: string) => setTo(text)}
          />
        </View>
      </View>

      {/* Date and Time Picker */}
      <View style={styles.datetimeContainer}>
        <View style={[styles.inputContainer, {flex: 1, marginRight: 10}]}>
          <Text style={styles.label}>Date</Text>
          <TouchableOpacity 
            style={styles.dateTimeButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text>{date.toLocaleDateString()}</Text>
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onDateChange}
            />
          )}
        </View>
        
        <View style={[styles.inputContainer, {flex: 1}]}>
          <Text style={styles.label}>Time</Text>
          <TouchableOpacity 
            style={styles.dateTimeButton}
            onPress={() => setShowTimePicker(true)}
          >
            <Text>{time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</Text>
          </TouchableOpacity>
          {showTimePicker && (
            <DateTimePicker
              value={time}
              mode="time"
              display="default"
              onChange={onTimeChange}
            />
          )}
        </View>
      </View>

      {/* Passengers */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Passengers</Text>
        <TextInput
          style={[styles.input, {width: '100%'}]}
          placeholder="Number of passengers"
          keyboardType="numeric"
          value={passengers}
          onChangeText={(text: string) => setPassengers(text)}
        />
      </View>

      {/* Search Button */}
      <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
        <Text style={styles.searchButtonText}>Search Buses</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  inputContainer: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  iconContainer: {
    marginHorizontal: 8,
    marginBottom: 8,
  },
  datetimeContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  dateTimeButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#f9f9f9',
  },
  searchButton: {
    backgroundColor: '#FF6B6B',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  searchButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FindBus;
