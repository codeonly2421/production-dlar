import { NextResponse } from "next/server";

import { sendEmail } from "@/lib/mail";

import { contactSchema } from "@/app/(landing)/contact/lib/contact-schema";
import { createContactEmail } from "@/app/(landing)/contact/lib/contact-email";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check your input.",
          fields: parsed.error.flatten().fieldErrors,
        },
        {
          status: 400,
        },
      );
    }

    const data = parsed.data;

    const emailContent = createContactEmail(data);

    await sendEmail({
      to: "services@dlar-system.com",
      subject: `New Contact Inquiry: ${data.subject}`,
      ...emailContent,
    });

    return NextResponse.json({
      success: true,
      message:
        "Thank you for contacting us. Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Contact Form Error:", error);

    return NextResponse.json(
      {
        error: "Unable to send your message. Please try again later.",
      },
      {
        status: 500,
      },
    );
  }
}
