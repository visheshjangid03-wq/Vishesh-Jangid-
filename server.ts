import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API route for contact inquiries
app.post("/api/inquiry", async (req, res) => {
  const { name, email, message, subject } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    const receiver = process.env.INQUIRY_RECEIVER || user;

    if (!user || !pass) {
      console.log(`Environment check: GMAIL_USER defined: ${!!user}, GMAIL_APP_PASSWORD defined: ${!!pass}`);
      return res.status(500).json({ error: "Email service not configured. Please go to Settings > Secrets and add GMAIL_USER and GMAIL_APP_PASSWORD." });
    }

    // Aggressive sanitization (remove spaces and quotes if user copied them by mistake)
    const sanitizedUser = String(user).trim().replace(/['"]/g, '');
    const sanitizedPass = String(pass).replace(/\s+/g, '').replace(/['"]/g, '');
    
    console.log(`Email attempt: ${sanitizedUser} | Pwd len: ${sanitizedPass.length} | Target: ${receiver}`);

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { 
        user: sanitizedUser, 
        pass: sanitizedPass 
      }
    });

    // Test the connection
    try {
      await transporter.verify();
      console.log("SMTP connection verified successfully");
    } catch (verifyError) {
      console.error("SMTP Verification failed:", verifyError);
      return res.status(500).json({ 
        error: "Gmail authentication failed.",
        details: "Please ensure: 1. You used an 'App Password' (not your regular Gmail password). 2. 2-Step Verification is enabled on your Google account. 3. Both GMAIL_USER and GMAIL_APP_PASSWORD are correct in Settings > Secrets."
      });
    }

    const mailOptions = {
      from: sanitizedUser,
      to: receiver,
      subject: `New Inquiry: ${subject || "General"} from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Subject: ${subject || "N/A"}
        
        Message:
        ${message}
      `,
      replyTo: email
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Inquiry sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send inquiry" });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
