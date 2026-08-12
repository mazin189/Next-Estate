import { prisma } from "../database/db";

export async function getRecentProperties(){
  try {
    const properties = await prisma.property.findMany({
      take:6,
      orderBy: {
        createdAt: "desc"
      }
    })

    return properties
  } catch (error) {
    console.error("failed to fetch", error)
    return []
  }
}