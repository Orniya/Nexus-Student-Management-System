import { users } from "../data/users.js";
import { hashPassword, comparePassword } from "../utils/hashPassword.js";
import { generateToken } from "../utils/generateToken.js";
export async function register({ name, email, password }) {
  email = email.toLowerCase().trim();
  if (users.some((u) => u.email === email)) {
    const e = new Error("Email already registered");
    e.status = 409;
    throw e;
  }
  const user = {
    id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    name: name.trim(),
    email,
    password: await hashPassword(password),
    role: "user",
  };
  users.push(user);
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}
export async function login({ email, password }) {
  const user = users.find((u) => u.email === email.toLowerCase().trim());
  if (!user || !(await comparePassword(password, user.password))) {
    const e = new Error("Invalid email or password");
    e.status = 401;
    throw e;
  }
  return {
    token: generateToken(user),
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
  };
}
