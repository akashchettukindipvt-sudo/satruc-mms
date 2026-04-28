import { Resend } from "npm:resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
const STORE_EMAIL = Deno.env.get("STORE_EMAIL") || "akashchettukindipvt@gmail.com";

Deno.serve(async (req) => {
  try {
    const payload = await req.json();
    const { record, type, old_record } = payload;

    let subject = "";
    let html = "";
    let to = STORE_EMAIL;

    if (type === "INSERT") {
      // New Request Created
      subject = `New Material Request: ${record.item_name}`;
      html = `
        <div style="font-family: sans-serif; padding: 20px;">
          <h1 style="color: #0f172a;">New Material Request</h1>
          <p><strong>Item:</strong> ${record.item_name}</p>
          <p><strong>Quantity:</strong> ${record.qty}</p>
          <p><strong>Requester:</strong> ${record.requester_name} (${record.requester_email || 'N/A'})</p>
          <p><strong>Department:</strong> ${record.department}</p>
          <hr />
          <p style="font-size: 12px; color: #64748b;">This is an automated notification from Satruc MMS.</p>
        </div>
      `;
    } else if (type === "UPDATE" && old_record && old_record.status !== record.status) {
      // Status Changed (e.g., Approved/Rejected)
      to = record.requester_email || STORE_EMAIL;
      subject = `Material Request Update: ${record.item_name} is ${record.status}`;
      html = `
        <div style="font-family: sans-serif; padding: 20px;">
          <h1 style="color: #0f172a;">Request Update</h1>
          <p>Your request for <strong>${record.item_name}</strong> has been updated to: <span style="color: #2563eb; font-weight: bold;">${record.status}</span>.</p>
          <p><strong>Quantity:</strong> ${record.qty}</p>
          <hr />
          <p style="font-size: 12px; color: #64748b;">This is an automated notification from Satruc MMS.</p>
        </div>
      `;
    }

    if (subject) {
      const { data, error } = await resend.emails.send({
        from: "Satruc MMS <notifications@resend.dev>",
        to: [to],
        subject: subject,
        html: html,
      });

      if (error) {
        console.error("Resend error:", error);
        return new Response(JSON.stringify({ error }), { status: 400 });
      }

      return new Response(JSON.stringify({ success: true, data }), { status: 200 });
    }

    return new Response(JSON.stringify({ message: "No action taken" }), { status: 200 });
  } catch (err) {
    console.error("Function error:", err);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
