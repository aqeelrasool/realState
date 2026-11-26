import { SEED_INVENTORY, SEED_PROJECTS } from "./seed";
import { getSupabaseAdminClient, getSupabaseClient, isSupabaseConfigured } from "./supabase";
import { InventoryItem, ProjectItem } from "./types";

// In-memory demo store for zero-config preview before Supabase is connected.
const globalStore = globalThis as typeof globalThis & {
  __demoInventory?: InventoryItem[];
  __demoProjects?: ProjectItem[];
};

function getDemoInventory(): InventoryItem[] {
  if (!globalStore.__demoInventory) {
    globalStore.__demoInventory = [...SEED_INVENTORY];
  }
  return globalStore.__demoInventory;
}

function getDemoProjects(): ProjectItem[] {
  if (!globalStore.__demoProjects) {
    globalStore.__demoProjects = [...SEED_PROJECTS];
  }
  return globalStore.__demoProjects;
}

export async function fetchInventoryById(
  id: string
): Promise<InventoryItem | null> {
  const supabase = getSupabaseClient();

  // Always check demo/seed data first so IDs like "inv-1" resolve correctly
  // even when Supabase is configured (Supabase won't have seed IDs)
  const demoItem = getDemoInventory().find((i) => i.id === id);
  if (demoItem) return demoItem;

  if (!supabase) return null;

  const { data, error } = await supabase
    .from("inventory")
    .select("*")
    .eq("id", id)
    .single();
  if (error || !data) return null;
  return data as InventoryItem;
}

export async function fetchProjectBySlug(
  slug: string
): Promise<ProjectItem | null> {
  const supabase = getSupabaseClient();

  // Always check demo/seed data first so slugs like "atrium-hill" resolve correctly
  const demoProject = getDemoProjects().find((p) => p.slug === slug);
  if (demoProject) return demoProject;

  if (!supabase) return null;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .single();
  if (error || !data) return null;
  return data as ProjectItem;
}

export async function fetchInventory(): Promise<{
  items: InventoryItem[];
  mode: "supabase" | "demo";
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { items: getDemoInventory(), mode: "demo" };
  }

  const { data, error } = await supabase
    .from("inventory")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    // Supabase connected but empty / errored — show seed data so site isn't blank
    console.error("Supabase inventory fetch error or empty:", error?.message);
    return { items: getDemoInventory(), mode: "demo" };
  }

  return { items: data as InventoryItem[], mode: "supabase" };
}

export async function createInventoryItem(
  input: Omit<InventoryItem, "id" | "created_at">
): Promise<InventoryItem> {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !isSupabaseConfigured()) {
    const newItem: InventoryItem = {
      ...input,
      id: `inv-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    const list = getDemoInventory();
    list.unshift(newItem);
    return newItem;
  }

  const { data, error } = await supabase
    .from("inventory")
    .insert([input])
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Failed to create inventory item");
  }
  return data as InventoryItem;
}

export async function updateInventoryItem(
  id: string,
  updates: Partial<Omit<InventoryItem, "id" | "created_at">>
): Promise<InventoryItem> {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !isSupabaseConfigured()) {
    const list = getDemoInventory();
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) throw new Error("Item not found");
    list[idx] = { ...list[idx], ...updates };
    return list[idx];
  }

  const { data, error } = await supabase
    .from("inventory")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Failed to update inventory item");
  }
  return data as InventoryItem;
}

export async function deleteInventoryItem(id: string): Promise<void> {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !isSupabaseConfigured()) {
    const list = getDemoInventory();
    const idx = list.findIndex((item) => item.id === id);
    if (idx !== -1) list.splice(idx, 1);
    return;
  }

  const { error } = await supabase.from("inventory").delete().eq("id", id);
  if (error) {
    throw new Error(error.message || "Failed to delete inventory item");
  }
}

export async function fetchProjects(): Promise<{
  items: ProjectItem[];
  mode: "supabase" | "demo";
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { items: getDemoProjects(), mode: "demo" };
  }

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    console.error("Supabase projects fetch error or empty:", error?.message);
    return { items: getDemoProjects(), mode: "demo" };
  }

  return { items: data as ProjectItem[], mode: "supabase" };
}

export async function createProjectItem(
  input: Omit<ProjectItem, "id" | "created_at">
): Promise<ProjectItem> {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !isSupabaseConfigured()) {
    const newItem: ProjectItem = {
      ...input,
      id: `proj-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    const list = getDemoProjects();
    list.unshift(newItem);
    return newItem;
  }

  const { data, error } = await supabase
    .from("projects")
    .insert([input])
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Failed to create project");
  }
  return data as ProjectItem;
}

export async function updateProjectItem(
  id: string,
  updates: Partial<Omit<ProjectItem, "id" | "created_at">>
): Promise<ProjectItem> {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !isSupabaseConfigured()) {
    const list = getDemoProjects();
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) throw new Error("Project not found");
    list[idx] = { ...list[idx], ...updates };
    return list[idx];
  }

  const { data, error } = await supabase
    .from("projects")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Failed to update project");
  }
  return data as ProjectItem;
}

export async function deleteProjectItem(id: string): Promise<void> {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !isSupabaseConfigured()) {
    const list = getDemoProjects();
    const idx = list.findIndex((item) => item.id === id);
    if (idx !== -1) list.splice(idx, 1);
    return;
  }

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) {
    throw new Error(error.message || "Failed to delete project");
  }
}
