import React, { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import StudentController from "@/mvc/controllers/StudentController";
import NetworkService from "@/mvc/services/NetworkService";
import ConnectionBar from "@/mvc/components/ConnectionBar";

export default function ListStudentsScreen() {
  const [students, setStudents] = useState<any[]>([]);

  useEffect(() => {
    load();

    const subscription = StudentController.subscribeToChanges(() => {
      load();
    });

    const localSub = StudentController.subscribeToLocalAdds((newStudent: any) => {
      setStudents((prev) => [newStudent, ...prev]);
    });

    return () => {
      subscription?.unsubscribe?.();
      localSub?.unsubscribe?.();
    };
  }, []);

  const load = async () => {
    const list = await StudentController.getStudents();
    setStudents(list);
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ backgroundColor: "#ffb3c6", padding: 20 }}>
        <Text style={{ fontSize: 22, textAlign: "center", fontWeight: "bold" }}>
          Lista de Alumnos
        </Text>
      </View>

      <ConnectionBar isConnected={NetworkService.getConnectionStatus()} />

      <View style={{ padding: 20 }}>
        <View style={{ backgroundColor: "#ffd6e0", padding: 20, borderRadius: 10 }}>
          <FlatList
            data={students}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={{ marginBottom: 15 }}>
                <Text>Matrícula: {item.matricula}</Text>
                <Text>Nombre: {item.nombre}</Text>
                <Text>Semestre: {item.semestre}</Text>
              </View>
            )}
          />
        </View>
      </View>
    </View>
  );
}
