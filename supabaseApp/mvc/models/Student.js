export default class Student {
  constructor({ id, matricula, nombre, semestre, created_at }) {
    this.id = id;
    this.matricula = matricula;
    this.nombre = nombre;
    this.semestre = semestre;
    this.created_at = created_at;
  }
}
