import supabase from "../services/SupabaseClient";
import Student from "../models/Student";

class StudentController {
  constructor() {
    this._localAddListeners = [];
    this._optimistic = [];
  }

  async addStudentOptimistic(studentData, onLocalAdd) {

    const fake = new Student({
      id: Date.now(),
      ...studentData,
      created_at: new Date().toISOString()
    });

    this._optimistic.unshift(fake);

    try {
      onLocalAdd && onLocalAdd(fake);
    } catch (e) {}

    this._localAddListeners.forEach((l) => {
      try {
        l(fake);
      } catch (e) {}
    });

    const { data, error } = await supabase
      .from("students")
      .insert({
        ...studentData,
        created_at: new Date().toISOString()
      })
      .select();

    if (error) {
      console.log("Error insert:", error);
    }

    if (data && data.length) {
      const inserted = data[0];
      this._optimistic = this._optimistic.filter(
        (o) =>
          !(
            o.matricula === studentData.matricula &&
            o.nombre === studentData.nombre &&
            o.semestre === studentData.semestre
          )
      );
      return data;
    }

    return data;
  }

  async getStudents() {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log("Error fetching students:", error);
      return [];
    }

    if (!data) return [];

    const server = data.map((s) => new Student(s));

    if (this._optimistic && this._optimistic.length) {
      const existingMatriculas = new Set(server.map((s) => s.matricula));
      const onlyOptimistic = this._optimistic.filter(
        (o) => !existingMatriculas.has(o.matricula)
      );
      return [...onlyOptimistic, ...server];
    }

    return server;
  }

  subscribeToChanges(callback) {
    try {
      const channel = supabase
        .channel("students-realtime")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "students",
          },
          (payload) => {
            console.log("Realtime event:", payload);
            callback(payload);
          }
        )
        .subscribe();

      return {
        unsubscribe: () => {
          supabase.removeChannel(channel);
        },
      };
    } catch (err) {
      console.warn("subscribeToChanges error:", err);
      return { unsubscribe: () => {} };
    }
  }

  subscribeToLocalAdds(callback) {
    this._localAddListeners.push(callback);
    return {
      unsubscribe: () => {
        this._localAddListeners = this._localAddListeners.filter(
          (l) => l !== callback
        );
      },
    };
  }
}

export default new StudentController();