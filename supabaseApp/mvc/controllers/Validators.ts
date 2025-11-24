export const validateStudent = ({
  matricula,
  nombre,
  semestre,
}: {
  matricula: string;
  nombre: string;
  semestre: string;
}) => {
  if (!matricula) return "Te falta la matrícula";
  if (!/^A\d{8}$/.test(matricula))
    return "Matrícula inválida: debe ser A + 8 números";

  if (!nombre) return "Te falta el nombre";
  if (!/^[a-zA-Z\s]+$/.test(nombre))
    return "Nombre inválido: solo letras y espacios";

  if (!semestre) return "Te falta el semestre";
  if (!/^\d$/.test(semestre)) return "Semestre inválido: solo un número";

  return null; 
};
