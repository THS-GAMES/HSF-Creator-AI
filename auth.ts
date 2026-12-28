import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { prisma } from "./prisma";
const secret = () => {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) throw new Error("AUTH_SECRET precisa ter ao menos 32 caracteres.");
  return new TextEncoder().encode(value);
};
export async function createSession(userId: string) {
  const token = await new SignJWT({ sub: userId }).setProtectedHeader({ alg:"HS256" })
    .setIssuedAt().setExpirationTime("7d").sign(secret());
  (await cookies()).set("hsf_session", token, { httpOnly:true, secure:process.env.NODE_ENV==="production", sameSite:"lax", path:"/", maxAge:604800 });
}
export async function currentUser() {
  const token=(await cookies()).get("hsf_session")?.value;
  if (!token) return null;
  try { const {payload}=await jwtVerify(token,secret()); if(!payload.sub) return null; return await prisma.user.findUnique({where:{id:String(payload.sub)},select:{id:true,email:true,role:true,locale:true}}); }
  catch { return null; }
}
export async function requireUser() { const user=await currentUser(); if(!user) throw new Error("UNAUTHORIZED"); return user; }
export async function verifyPassword(password:string, hash:string) { return bcrypt.compare(password,hash); }
export async function hashPassword(password:string) { return bcrypt.hash(password,12); }
