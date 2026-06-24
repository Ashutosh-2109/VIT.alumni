import type { PrismaClient, Tag } from "@prisma/client";

export type StudentProfileInput = {
  displayName: string;
  degree: string;
  yearOfStudy: number;
};

export type AlumniProfileInput = {
  displayName: string;
  company: string;
  jobTitle: string;
  graduationYear: number;
  bio?: string;
  tagNames: string[];
};

export async function createStudentProfile(
  userId: string,
  data: StudentProfileInput,
  prisma: PrismaClient,
) {
  const placeholderName = `pending-${userId}`;

  return prisma.studentProfile.create({
    data: {
      userId,
      anonymousName: placeholderName,
      displayName: data.displayName,
      degree: data.degree,
      yearOfStudy: data.yearOfStudy,
    },
  });
}

export async function createAlumniProfile(
  userId: string,
  data: AlumniProfileInput,
  prisma: PrismaClient,
) {
  const tags = await upsertTags(data.tagNames, prisma);

  return prisma.alumniProfile.create({
    data: {
      userId,
      displayName: data.displayName,
      company: data.company,
      jobTitle: data.jobTitle,
      graduationYear: data.graduationYear,
      bio: data.bio,
      tags: {
        connect: tags.map((tag) => ({ id: tag.id })),
      },
    },
    include: { tags: true },
  });
}

export async function getStudentProfile(userId: string, prisma: PrismaClient) {
  return prisma.studentProfile.findUnique({
    where: { userId },
  });
}

export async function getAlumniProfile(userId: string, prisma: PrismaClient) {
  return prisma.alumniProfile.findUnique({
    where: { userId },
    include: { tags: true },
  });
}

export async function getAllTags(prisma: PrismaClient): Promise<Tag[]> {
  return prisma.tag.findMany({ orderBy: { name: "asc" } });
}

export async function upsertTags(
  tagNames: string[],
  prisma: PrismaClient,
): Promise<Tag[]> {
  const normalized = Array.from(
    new Set(tagNames.map((n) => n.trim().toLowerCase()).filter(Boolean)),
  );

  const tags: Tag[] = [];
  for (const name of normalized) {
    const tag = await prisma.tag.upsert({
      where: { name },
      create: { name },
      update: {},
    });
    tags.push(tag);
  }
  return tags;
}
