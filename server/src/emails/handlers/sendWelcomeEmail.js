import { mailtrapClient, sender } from "../../config/mailtrap.config.js";
import welcomeEmailTemplate from "../templates/welcomeEmailTemplate.js";

const sendWelcomeEmail = async (name, email, profileUrl) => {
  const recipient = [{ email }];

  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      subject: "Welcome to Connect Me",
      html: welcomeEmailTemplate(name, profileUrl),
      category: "Welcome Email",
    });

    console.log("Welcome Email sent successfully!", response);
  } catch (error) {
    throw error.message;
  }
};

export default sendWelcomeEmail;
