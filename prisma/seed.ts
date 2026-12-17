import { PrismaClient } from "../generated/prisma/client";

import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";


const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.application.deleteMany();
  await prisma.job.deleteMany();
  await prisma.user.deleteMany();

  const employer = await prisma.user.create({
    data: {
      id: "seed-employer",
      name: "Acme Hiring",
      email: "hr@acme.dev",
      role: "EMPLOYER",
      emailVerified: true,
    },
  });

  await prisma.job.createMany({
    data: [
      {
        title: "Frontend Developer",
        company: "Acme",
        domain: "frontend",
        location: "Pune",
        type: "FULL_TIME",
        description: "Build React interfaces.",
        employerId: employer.id,
          },
          {
            title: "Android Developer",
            company: "Acme",
            domain: "frontend",
            location: "Banglore",
            type: "FULL_TIME",
            description: "Build React interfaces.",
            employerId: employer.id,
          },
          {
            title: "Frontend Developer",
            company: "Acme",
            domain: "frontend",
            location: "Mumbai",
            type: "FULL_TIME",
            description: "Build React interfaces.",
            employerId: employer.id,
          },
          {
            title: "backend Developer",
            company: "Acme",
            domain: "frontend",
            location: "Banglore",
            type: "FULL_TIME",
            description: "Build React interfaces.",
            employerId: employer.id,
          },
          {
            title: "Frontend Developer",
            company: "Acme",
            domain: "frontend",
            location: "chennai",
            type: "FULL_TIME",
            description: "Build React interfaces.",
            employerId: employer.id,
          },
          {
            title: "Frontend Developer",
            company: "Acme",
            domain: "frontend",
            location: "Mumbai",
            type: "FULL_TIME",
            description: "Build React interfaces.",
            employerId: employer.id,
          },
          {
            title: "android Developer",
            company: "Acme",
            domain: "frontend",
            location: "Mumbai",
            type: "FULL_TIME",
            description: "Build React interfaces.",
            employerId: employer.id,
          },
          {
            title: "backend Developer",
            company: "Acme",
            domain: "frontend",
            location: "Mumbai",
            type: "FULL_TIME",
            description: "Build React interfaces.",
            employerId: employer.id,
          },
      // TODO: add 7 more jobs across domains:
      // frontend, backend, data, design, devops, ai
      // vary location and type (remote, internship, etc.)
    ],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });