/**
 * Email transcript API endpoint
 * Sends conversation summary to user's email
 */

import { type NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import type { Message } from "@/types/chat";

interface EmailRequest {
  email: string;
  messages: Message[];
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as EmailRequest;
    const { email, messages } = body;

    // Validate input
    if (!email || !messages || messages.length === 0) {
      return NextResponse.json(
        { error: "Email and messages are required" },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 },
      );
    }

    // Check for Resend API key
    const resendApiKey = process.env.RESEND_API_KEY;
    if (!resendApiKey) {
      console.error("RESEND_API_KEY not configured");
      return NextResponse.json(
        { error: "Email service not configured" },
        { status: 500 },
      );
    }

    // Initialize Resend
    const resend = new Resend(resendApiKey);

    // Format conversation for email
    const conversationHtml = messages
      .map((msg) => {
        const time = new Date(msg.timestamp).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        const role = msg.role === "user" ? "You" : "Amy's AI Assistant";
        const bgColor = msg.role === "user" ? "#f3f4f6" : "#f0e6f6";
        const textColor = msg.role === "user" ? "#374151" : "#6b21a8";

        return `
          <div style="margin-bottom: 20px; padding: 15px; background: ${bgColor}; border-radius: 8px; border-left: 4px solid ${textColor};">
            <div style="font-size: 12px; color: #6b7280; margin-bottom: 5px;">
              <strong style="color: ${textColor};">${role}</strong> · ${time}
            </div>
            <div style="color: #1f2937; line-height: 1.6; white-space: pre-wrap;">
              ${msg.content}
            </div>
          </div>
        `;
      })
      .join("");

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb; padding: 20px; margin: 0;">
          <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">

            <!-- Header -->
            <div style="background: linear-gradient(135deg, #a395b3 0%, #d4c5e0 100%); padding: 30px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 600;">
                Your Conversation with Amy's AI Assistant
              </h1>
              <p style="color: rgba(255, 255, 255, 0.9); margin: 10px 0 0 0; font-size: 14px;">
                ${new Date().toLocaleDateString([], {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>

            <!-- Content -->
            <div style="padding: 30px;">
              <p style="color: #6b7280; font-size: 14px; margin-bottom: 25px;">
                Here's a summary of your conversation about Amy Lee's professional experience and expertise.
              </p>

              ${conversationHtml}

              <!-- Footer -->
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                <p style="color: #9ca3af; font-size: 12px; margin: 0;">
                  This conversation was exported from <a href="https://amyhlee.com" style="color: #a395b3; text-decoration: none;">amyhlee.com</a>
                </p>
                <p style="color: #9ca3af; font-size: 12px; margin: 5px 0 0 0;">
                  Want to learn more? Visit Amy's portfolio or start a new conversation!
                </p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    // Send email
    const { data, error } = await resend.emails.send({
      from: "Amy's Portfolio <onboarding@resend.dev>", // Update with your verified domain
      to: [email],
      subject: "Your Conversation with Amy's AI Assistant",
      html: emailHtml,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Email sent successfully",
      emailId: data?.id,
    });
  } catch (error) {
    console.error("Email API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
