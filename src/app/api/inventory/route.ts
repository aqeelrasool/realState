import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  createInventoryItem,
  deleteInventoryItem,
  fetchInventory,
  updateInventoryItem,
} from "@/lib/data";

export async function GET() {
  try {
    const result = await fetchInventory();
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load inventory" },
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
    const title = String(body.title || "").trim();
    const listing_type = body.listing_type === "rent" ? "rent" : "sale";
    const price = Number(body.price) || 0;
    const area = String(body.area || "").trim();
    const location = String(body.location || "").trim();
    const description = String(body.description || "").trim();
    const image_url = String(body.image_url || "").trim();
    const featured = Boolean(body.featured);

    if (!title || !area || price <= 0) {
      return NextResponse.json(
        { error: "Title, valid Price, and Area are required." },
        { status: 400 }
      );
    }

    const item = await createInventoryItem({
      title,
      listing_type,
      price,
      area,
      location,
      description,
      image_url,
      featured,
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
    if (body.title !== undefined) updates.title = String(body.title).trim();
    if (body.listing_type !== undefined)
      updates.listing_type = body.listing_type === "rent" ? "rent" : "sale";
    if (body.price !== undefined) updates.price = Number(body.price) || 0;
    if (body.area !== undefined) updates.area = String(body.area).trim();
    if (body.location !== undefined)
      updates.location = String(body.location).trim();
    if (body.description !== undefined)
      updates.description = String(body.description).trim();
    if (body.image_url !== undefined)
      updates.image_url = String(body.image_url).trim();
    if (body.featured !== undefined) updates.featured = Boolean(body.featured);

    const item = await updateInventoryItem(id, updates);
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
    await deleteInventoryItem(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Delete failed" },
      { status: 500 }
    );
  }
}
