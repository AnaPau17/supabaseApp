import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import StudentController from "@/mvc/controllers/StudentController";
import NetworkService from "@/mvc/services/NetworkService";
import ConnectionBar from "@/mvc/components/ConnectionBar";
import { validateStudent } from "@/mvc/controllers/Validators";

export default function AddStudentScreen() {
  const [matricula, setMatricula] = useState("");
  const [nombre, setNombre] = useState("");
  const [semestre, setSemestre] = useState("");

  const handleSave = async () => {
    const error = validateStudent({ matricula, nombre, semestre });
    if (error) {
      Alert.alert("Error", error);
      return;
    }

    // Verificamos que no exista la matricula
    const existing = await StudentController.getStudents();
    if (existing.some((s) => s.matricula === matricula)) {
      return Alert.alert("Error", "Ya existe un alumno con esa matrícula");
    }

    const student = { matricula, nombre, semestre };

    await StudentController.addStudentOptimistic(student, () => {
      console.log("Optimistic UI updated");
    });

    setMatricula("");
    setNombre("");
    setSemestre("");
  };

  return (
    <View style={{ flex: 1 }}>
      <View style={{ backgroundColor: "#ffb3c6", padding: 20 }}>
        <Text style={{ fontSize: 22, textAlign: "center", fontWeight: "bold" }}>
          Registrar Alumno
        </Text>
      </View>

      <ConnectionBar isConnected={NetworkService.getConnectionStatus()} />

      <View style={{ padding: 20 }}>
        <View style={{ backgroundColor: "#ffd6e0", padding: 20, borderRadius: 10 }}>
          <Text>Matrícula</Text>
          <TextInput
            value={matricula}
            onChangeText={setMatricula}
            style={{ backgroundColor: "#fff", marginBottom: 10 }}
          />

          <Text>Nombre</Text>
          <TextInput
            value={nombre}
            onChangeText={setNombre}
            style={{ backgroundColor: "#fff", marginBottom: 10 }}
          />

          <Text>Semestre</Text>
          <TextInput
            value={semestre}
            onChangeText={setSemestre}
            style={{ backgroundColor: "#fff", marginBottom: 20 }}
          />

          <TouchableOpacity
            style={{ backgroundColor: "#ff80a6", padding: 15, borderRadius: 10 }}
            onPress={handleSave}
          >
            <Text style={{ textAlign: "center", color: "white", fontWeight: "bold" }}>
              Guardar
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
