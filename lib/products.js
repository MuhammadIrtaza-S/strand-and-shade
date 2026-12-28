import { getUser } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

const types = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export const fail = (error, status) => Response.json({ error }, { status });
export const isAdmin = async () => (await getUser())?.role === "admin";

// Checks the submitted form and uploads the photo if there is one
export async function readProduct(request) {
  const form = await request.formData();
  const text = (key) => String(form.get(key) ?? "").trim();
  const whole = (key) => (/^\d+$/.test(text(key)) ? Number(text(key)) : null);
  const product = {
    name: text("name"),
    description: text("description"),
    category: text("category"),
    price: whole("price"),
    stock: whole("stock"),
  };
  if (!product.name || !product.category || product.price === null || product.stock === null) {
    return { error: "Please check the product details" };
  }

  const file = form.get("image");
  if (file?.size > 0) {
    if (!types[file.type] || file.size > 2 * 1024 * 1024) return { error: "Photo must be JPG, PNG or WEBP, under 2 MB" };
    const path = `${crypto.randomUUID()}.${types[file.type]}`;
    const bucket = supabase.storage.from("product-images");
    const { error } = await bucket.upload(path, file, { contentType: file.type });
    if (error) {
      console.error(error);
      return { error: "Could not upload the photo" };
    }
    product.image_url = bucket.getPublicUrl(path).data.publicUrl;
  }
  return { product };
}

export async function removeImage(url) {
  const path = url?.split("/product-images/")[1];
  if (path) await supabase.storage.from("product-images").remove([path]);
}
