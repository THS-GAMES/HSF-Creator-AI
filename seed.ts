import{PrismaClient}from"@prisma/client";import bcrypt from"bcryptjs";
const p=new PrismaClient();
async function main(){const email=process.env.BOOTSTRAP_EMAIL?.toLowerCase();const password=process.env.BOOTSTRAP_PASSWORD;if(!email||!password)throw new Error("Defina BOOTSTRAP_EMAIL e BOOTSTRAP_PASSWORD no ambiente.");if(password.length<14)throw new Error("BOOTSTRAP_PASSWORD deve ter ao menos 14 caracteres.");const hash=await bcrypt.hash(password,12);await p.user.upsert({where:{email},update:{},create:{email,passwordHash:hash,role:"OWNER"}});console.log(`Conta proprietária verificada/criada: ${email}`)}
main().finally(()=>p.$disconnect());
