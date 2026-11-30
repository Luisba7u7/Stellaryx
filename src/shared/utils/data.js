import { supabase } from "./supabase.js";

function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

async function requireUserId() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;

  const userId = data.session?.user?.id || null;
  if (!userId) throw new Error("Inicia sesión para guardar elementos");
  return userId;
}

export async function registerUser({ name, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email: normalizeEmail(email),
    password,
    options: { data: { name: name.trim() } },
  });

  if (error) throw error;
  return { user: data.user, session: data.session };
}

export async function signInUser({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: normalizeEmail(email),
    password,
  });

  if (error) throw error;
  return data.user;
}

export async function getUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  if (!data.user) return null;

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("name, email, created_at")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError) throw profileError;

  return {
    ...data.user,
    name: profile?.name || data.user.user_metadata?.name || "",
    email: profile?.email || data.user.email,
    created_at: profile?.created_at,
  };
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getSaved() {
  const userId = await requireUserId();
  const { data, error } = await supabase
    .from("favorites")
    .select("saved_as, item_type, item_id, title, image_url, description")
    .eq("user_id", userId);

  if (error) throw error;

  return {
    favorites: data
      .filter((item) => item.saved_as === "favorite")
      .map((item) => mapSavedItem(item)),
    followedLaunches: data
      .filter(
        (item) => item.saved_as === "follow" && item.item_type === "launch",
      )
      .map((item) => mapSavedItem(item)),
    followedMissions: data
      .filter(
        (item) => item.saved_as === "follow" && item.item_type === "mission",
      )
      .map((item) => mapSavedItem(item)),
  };
}

function mapSavedItem(item) {
  return {
    type: item.item_type,
    id: String(item.item_id),
    title: item.title,
    image: item.image_url,
    description: item.description,
  };
}

function getSavedDescription(item) {
  const description = item.description.trim();
  const extraDetails = [];

  if (item.type === "launch") {
    if (item.date) {
      const date = new Date(item.date).toLocaleString("es-MX", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "UTC",
      });
      extraDetails.push(`Fecha: ${date} UTC`);
    }
    if (item.location) extraDetails.push(`Lugar: ${item.location}`);
    if (item.agency) extraDetails.push(`Empresa: ${item.agency}`);
  }

  if (item.type === "mission") {
    if (item.agency) extraDetails.push(`Empresa: ${item.agency}`);
    if (item.status) extraDetails.push(`Estado: ${item.status}`);
  }

  return [description, ...extraDetails].filter(Boolean).join("\n");
}

async function toggleSavedRecord(savedAs, itemType, itemId, details = {}) {
  const userId = await requireUserId();
  const normalizeId = String(itemId);
  const { data: existing, error } = await supabase
    .from("favorites")
    .select("id")
    .eq("user_id", userId)
    .eq("saved_as", savedAs)
    .eq("item_type", itemType)
    .eq("item_id", normalizeId)
    .maybeSingle();

  if (error) throw error;

  const result = existing
    ? await supabase.from("favorites").delete().eq("id", existing.id)
    : await supabase.from("favorites").insert({
        user_id: userId,
        saved_as: savedAs,
        item_type: itemType,
        item_id: normalizeId,
        ...details,
      });
  if (result.error) throw result.error;
  return getSaved();
}

export function toggleFavorite(item) {
  return toggleSavedRecord("favorite", item.type, item.id, {
    title: item.title,
    image_url: item.image,
    description: getSavedDescription(item),
  });
}

export function toggleFollow(item) {
  return toggleSavedRecord("favorite", item.type, item.id, {
    title: item.title,
    image_url: item.image,
    description: getSavedDescription(item),
  });
}

export async function updateUserName(name) {
    const userId = await requireUserId();
    const { error } = await supabase
      .from("profiles")
      .update({ name: name.trim() })
      .eq("id", userId);
    if(error) throw error;
    return getUser()
    
}
