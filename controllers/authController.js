import * as auth from "../services/authService.js";
import { users } from "../data/users.js";
export async function register(req, res, next) {
  try {
    const user = await auth.register(req.body);
    res
      .status(201)
      .json({ success: true, message: "Registered successfully", user });
  } catch (e) {
    next(e);
  }
}
export async function login(req, res, next) {
  try {
    const result = await auth.login(req.body);
    res.json({ success: true, message: "Login successful", ...result });
  } catch (e) {
    next(e);
  }
}
export function me(req, res) {
  const u = users.find((x) => x.id === req.user.id);
  if (!u)
    return res.status(404).json({ success: false, message: "User not found" });
  const { password, ...user } = u;
  res.json({ success: true, user });
}
export function logout(req, res) {
  res.json({
    success: true,
    message: "Logged out. Discard the token on the client.",
  });
}
