export function validateRegister(req, res, next) {
  const { name, email, password } = req.body;
  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    typeof password !== "string" ||
    password.length < 8
  )
    return res
      .status(400)
      .json({
        success: false,
        message: "Valid name, email, and password (8+ characters) are required",
      });
  next();
}
export function validateLogin(req, res, next) {
  const { email, password } = req.body;
  if (
    typeof email !== "string" ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    typeof password !== "string" ||
    !password
  )
    return res
      .status(400)
      .json({
        success: false,
        message: "Valid email and password are required",
      });
  next();
}
