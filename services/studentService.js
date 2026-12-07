import { students } from "../data/students.js";
export function list(query) {
  let result = [...students];
  if (query.name)
    result = result.filter((s) =>
      s.name.toLowerCase().includes(query.name.toLowerCase()),
    );
  if (query.course)
    result = result.filter((s) =>
      s.course.toLowerCase().includes(query.course.toLowerCase()),
    );
  if (query.status)
    result = result.filter(
      (s) => s.status.toLowerCase() === query.status.toLowerCase(),
    );
  return result;
}
export function get(id) {
  return students.find((s) => s.id === Number(id));
}
export function create(data) {
  const s = {
    id: students.length ? Math.max(...students.map((x) => x.id)) + 1 : 1,
    ...data,
    age: Number(data.age),
    gpa: Number(data.gpa),
  };
  students.push(s);
  return s;
}
export function update(id, data, partial = false) {
  const s = get(id);
  if (!s) return null;
  Object.assign(s, data);
  if (data.age !== undefined) s.age = Number(data.age);
  if (data.gpa !== undefined) s.gpa = Number(data.gpa);
  return s;
}
export function remove(id) {
  const i = students.findIndex((s) => s.id === Number(id));
  if (i < 0) return false;
  students.splice(i, 1);
  return true;
}
export function stats() {
  return {
    total: students.length,
    active: students.filter((s) => s.status === "Active").length,
    averageGpa: students.length
      ? Number(
          (students.reduce((n, s) => n + s.gpa, 0) / students.length).toFixed(
            2,
          ),
        )
      : 0,
  };
}
