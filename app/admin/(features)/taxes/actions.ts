"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

async function requireAdmin() {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  if (user.role !== "ADMIN") {
    throw new Error("Forbidden");
  }

  return user;
}

export async function getTaxes() {
  await requireAdmin();

  const taxes = await prisma.tax.findMany({
    orderBy: {
      date: "desc",
    },
    include: {
      user: {
        select: {
          id: true,
          businessName: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  });

  return taxes.map((tax) => ({
    id: tax.id,
    date: tax.date.toISOString(),
    taxType: tax.taxType,
    amount: Number(tax.amount),
    userId: tax.userId,
    user: tax.user,
    createdAt: tax.createdAt.toISOString(),
  }));
}

export async function getTaxUsers() {
  await requireAdmin();

  return prisma.user.findMany({
    where: {
      role: "USER",
      isActive: true,
    },
    select: {
      id: true,
      businessName: true,
      firstName: true,
      lastName: true,
    },
    orderBy: {
      businessName: "asc",
    },
  });
}

export async function createTax(data: {
  date: string;
  taxType: string;
  amount: number;
  userId: string;
}) {
  await requireAdmin();

  if (!data.date) {
    throw new Error("Tax date is required.");
  }

  if (!data.taxType.trim()) {
    throw new Error("Tax type is required.");
  }

  if (!Number.isFinite(data.amount) || data.amount <= 0) {
    throw new Error("Tax amount must be greater than zero.");
  }

  if (!data.userId) {
    throw new Error("Target user is required.");
  }

  const user = await prisma.user.findUnique({
    where: {
      id: data.userId,
    },
    select: {
      id: true,
      role: true,
      isActive: true,
    },
  });

  if (!user || user.role !== "USER" || !user.isActive) {
    throw new Error("Invalid target user.");
  }

  const tax = await prisma.tax.create({
    data: {
      date: new Date(data.date),
      taxType: data.taxType.trim(),
      amount: data.amount,
      userId: data.userId,
    },
    include: {
      user: {
        select: {
          id: true,
          businessName: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  });

  return {
    id: tax.id,
    date: tax.date.toISOString(),
    taxType: tax.taxType,
    amount: Number(tax.amount),
    userId: tax.userId,
    user: tax.user,
    createdAt: tax.createdAt.toISOString(),
  };
}

export async function deleteTax(id: string) {
  await requireAdmin();

  if (!id) {
    throw new Error("Tax ID is required.");
  }

  const tax = await prisma.tax.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
    },
  });

  if (!tax) {
    throw new Error("Tax record not found.");
  }

  await prisma.tax.delete({
    where: {
      id,
    },
  });

  return {
    success: true,
  };
}
