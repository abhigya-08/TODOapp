import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { UserModel } from "../models/userModel.js";

function buildToken(user) {
  const fullName = `${user.firstName} ${user.lastName}`;

  return {
    fullName,
    token: jwt.sign({ userId: user.id, fullName }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    }),
  };
}

export async function register(req, res) {
  const { firstName, lastName, username, password } = req.body;

  if (!firstName || !lastName || !username || !password) {
    return res.status(400).json({
      error: "First name, last name, username, and password are required",
    });
  }

  const existing = await UserModel.findOne({ where: { username } });
  if (existing) {
    return res.status(409).json({ error: "Username already taken" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await UserModel.create({
    firstName,
    lastName,
    username,
    passwordHash,
  });

  const { token, fullName } = buildToken(user);

  return res.status(201).json({
    token,
    id: user.id,
    username: user.username,
    fullName,
  });
}

export async function login(req, res) {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({
      error: "Username and password are required",
    });
  }

  const user = await UserModel.findOne({ where: { username } });
  if (!user) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  const { token, fullName } = buildToken(user);

  return res.json({
    token,
    id: user.id,
    username: user.username,
    fullName,
  });
}

export async function logout(req, res) {
  return res.status(204).send();
}
