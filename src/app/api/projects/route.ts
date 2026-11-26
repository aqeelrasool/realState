import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  createProjectItem,
  deleteProjectItem,
  fetchProjects,
  updateProjectItem,
} from "@/lib/data";
import { ProjectStatus } from "@/lib/types";

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function GET() {
  try {
    const result = await fetchProjects();
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load projects" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const location = String(body.location || "").trim();
    const price_range = String(body.price_range || "").trim();
    const area_range = String(body.area_range || "").trim();
    const description = String(body.description || "").trim();
    const image_url = String(body.image_url || "").trim();
    const status: ProjectStatus =
      body.status === "Upcoming" || body.status === "Sold Out"
        ? body.status
        : "Selling Now";
    const highlights: string[] = Array.isArray(body.highlights)
      ? body.highlights.map((h: unknown) => String(h).trim()).filter(Boolean)
      : String(body.highlights || "")
          .split(",")
          .map((h) => h.trim())
          .filter(Boolean);

    if (!name || !location || !price_range || !area_range) {
      return NextResponse.json(
        { error: "Name, Location, Price Range, and Area Range are required." },
        { status: 400 }
      );
    }

    const slug = `${slugify(name)}-${Date.now().toString().slice(-4)}`;
    const item = await createProjectItem({
      name,
      slug,
      status,
      location,
      price_range,
      area_range,
      description,
      highlights,
      image_url,
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Create failed" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const id = String(body.id || "");
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const updates: Record<string, unknown> = {};
    if (body.name !== undefined) updates.name = String(body.name).trim();
    if (body.status !== undefined) updates.status = body.status;
    if (body.location !== undefined)
      updates.location = String(body.location).trim();
    if (body.price_range !== undefined)
      updates.price_range = String(body.price_range).trim();
    if (body.area_range !== undefined)
      updates.area_range = String(body.area_range).trim();
    if (body.description !== undefined)
      updates.description = String(body.description).trim();
    if (body.image_url !== undefined)
      updates.image_url = String(body.image_url).trim();
    if (body.highlights !== undefined) {
      updates.highlights = Array.isArray(body.highlights)
        ? body.highlights.map((h: unknown) => String(h).trim()).filter(Boolean)
        : String(body.highlights)
            .split(",")
            .map((h) => h.trim())
            .filter(Boolean);
    }

    const item = await updateProjectItem(id, updates);
    return NextResponse.json({ item });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    await deleteProjectItem(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
