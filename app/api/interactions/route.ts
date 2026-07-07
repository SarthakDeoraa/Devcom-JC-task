import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { interactionSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const movieId = request.nextUrl.searchParams.get("movieId");

    if (movieId) {
      const interactions = await prisma.interaction.findMany({
        where: { userId: session.user.id, movieId },
      });
      return NextResponse.json({ success: true, interactions });
    }

    const interactions = await prisma.interaction.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({ success: true, interactions });
  } catch (error) {
    console.error("Interactions GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch interactions" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const result = interactionSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error.issues[0].message },
        { status: 400 }
      );
    }

    const { movieId, type, value } = result.data;

    const interaction = await prisma.interaction.upsert({
      where: {
        userId_movieId_type: {
          userId: session.user.id,
          movieId,
          type,
        },
      },
      update: { value: value || null },
      create: {
        userId: session.user.id,
        movieId,
        type,
        value: value || null,
      },
    });

    return NextResponse.json({ success: true, interaction });
  } catch (error) {
    console.error("Interactions POST error:", error);
    return NextResponse.json(
      { error: "Failed to save interaction" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const movieId = request.nextUrl.searchParams.get("movieId");
    const type = request.nextUrl.searchParams.get("type");

    if (!movieId || !type) {
      return NextResponse.json(
        { error: "Movie ID and type are required" },
        { status: 400 }
      );
    }

    await prisma.interaction.deleteMany({
      where: {
        userId: session.user.id,
        movieId,
        type,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Interactions DELETE error:", error);
    return NextResponse.json(
      { error: "Failed to delete interaction" },
      { status: 500 }
    );
  }
}
