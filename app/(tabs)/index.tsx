import { FlatList, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import StudentItem from "@/components/student-item";
import SearchBar from "@/components/search-bar";
import StudentDetail from "@/components/student-detail";

import { Student, STUDENTS } from "@/data/students";

export default function HomeScreen() {
    const [query, setQuery] = useState<string>("");
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const handleSelect = (student: Student) => {
        setSelectedStudent((prev) =>
            prev?.id === student.id ? null : student
        );
    };

    const filtered = STUDENTS.filter((s) => {
        return (
            s.name.toLowerCase().includes(query.toLowerCase()) ||
            s.department.toLowerCase().includes(query.toLowerCase())
        );
    });

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.titleBar}>
                <Text style={styles.title}>Student Directory</Text>
            </View>

            {/* Search */}
            <SearchBar value={query} onChangeText={setQuery} />

            {/* Student List */}
            <FlatList
                data={filtered}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <StudentItem
                        student={item}
                        onPress={() => handleSelect(item)}
                        isSelected={selectedStudent?.id === item.id}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>
                            No students match "{query}"
                        </Text>
                    </View>
                }
                contentContainerStyle={{ paddingBottom: 20 }}
            />

            {/* Detail View */}
            {selectedStudent && (
                <StudentDetail student={selectedStudent} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F0F4F8",
    },

    titleBar: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 14,
        backgroundColor: "#0D1F4E",
    },

    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#FFFFFF",
    },

    empty: {
        padding: 40,
        alignItems: "center",
    },

    emptyText: {
        fontSize: 14,
        color: "#94A3B8",
    },
});