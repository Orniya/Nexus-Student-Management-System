export function validateStudent(partial = false) {
  return (req, res, next) => {
    const b = req.body;
    const required = ["name", "email", "age", "course", "gpa", "status"];
    if (!partial && required.some((k) => b[k] === undefined))
      return res
        .status(400)
        .json({ success: false, message: "All student fields are required" });
    if (b.name !== undefined && (typeof b.name !== "string" || !b.name.trim()))
      return res
        .status(400)
        .json({ success: false, message: "Name must be a non-empty string" });
    if (b.email !== undefined && !/^\S+@\S+\.\S+$/.test(b.email))
      return res.status(400).json({ success: false, message: "Invalid email" });
    if (
      b.age !== undefined &&
      (!Number.isInteger(Number(b.age)) || Number(b.age) < 1)
    )
      return res
        .status(400)
        .json({ success: false, message: "Age must be a positive integer" });
    if (b.course !== undefined && typeof b.course !== "string")
      return res
        .status(400)
        .json({ success: false, message: "Course must be a string" });
    if (
      b.gpa !== undefined &&
      (!Number.isFinite(Number(b.gpa)) ||
        Number(b.gpa) < 0 ||
        Number(b.gpa) > 4)
    )
      return res
        .status(400)
        .json({ success: false, message: "GPA must be between 0 and 4" });
    if (
      b.status !== undefined &&
      !["Active", "Inactive", "Graduated"].includes(b.status)
    )
      return res
        .status(400)
        .json({ success: false, message: "Invalid status" });
    next();
  };
}
