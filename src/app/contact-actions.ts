"use server"

// Simple server action to capture contact form submissions.
// In production, connect your email service, database, or webhook here.
export async function sendMessage(formData: FormData) {
  const name = String(formData.get("name") || "")
  const email = String(formData.get("email") || "")
  const message = String(formData.get("message") || "")

  // Simulate processing latency
  await new Promise((r) => setTimeout(r, 700))

  console.log("New inquiry:", { name, email, message })
  // You can integrate with email or DB here.
  return { ok: true }
}
