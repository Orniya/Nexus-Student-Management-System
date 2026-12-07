import * as service from "../services/studentService.js";
export function list(req, res) {
  res.json({
    success: true,
    count: service.list(req.query).length,
    students: service.list(req.query),
  });
}
export function get(req, res) {
  const s = service.get(req.params.id);
  if (!s)
    return res
      .status(404)
      .json({ success: false, message: "Student not found" });
  res.json({ success: true, student: s });
}
export function create(req, res) {
  res.status(201).json({ success: true, student: service.create(req.body) });
}
export function update(req, res) {
  const s = service.update(req.params.id, req.body);
  if (!s)
    return res
      .status(404)
      .json({ success: false, message: "Student not found" });
  res.json({ success: true, student: s });
}
export function patch(req, res) {
  const s = service.update(req.params.id, req.body, true);
  if (!s)
    return res
      .status(404)
      .json({ success: false, message: "Student not found" });
  res.json({ success: true, student: s });
}
export function remove(req, res) {
  if (!service.remove(req.params.id))
    return res
      .status(404)
      .json({ success: false, message: "Student not found" });
  res.json({ success: true, message: "Student deleted" });
}
export function stats(req, res) {
  res.json({ success: true, stats: service.stats() });
}
