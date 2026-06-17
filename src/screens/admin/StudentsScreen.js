import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, FlatList } from 'react-native';
import HeaderBar from '../../components/HeaderBar';
import InputField from '../../components/InputField';
import StudentListItem from '../../components/StudentListItem';
import colors from '../../theme/colors';
import { students } from '../../mock/data'; // ✅ IMPORT MOCK DATA

export default function StudentsScreen() {
  const [search, setSearch] = useState('');

  // ✅ FILTER LOGIC
  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <HeaderBar title="Students" />

      <View style={styles.content}>
        
        {/* 🔍 SEARCH */}
        <InputField 
          placeholder="Search students..." 
          value={search} 
          onChangeText={setSearch} 
        />

        {/* 📋 STUDENT LIST */}
        <FlatList
          data={filteredStudents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <StudentListItem
              name={item.name}
              subtitle={item.className} // ✅ FIXED
              avatar={item.avatar}     // ✅ ADD AVATAR
              onEdit={() => console.log('Edit', item.name)}
            />
          )}
          showsVerticalScrollIndicator={false}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
    flex: 1,
  },
});