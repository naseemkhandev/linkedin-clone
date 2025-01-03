import { mailtrapClient } from "../../config/mailtrap.config.js";
import commentNotificationEmailTemplate from "../templates/commentNotificationEmailTemplate.js";

const sendCommentNotificationEmail = async (
  recipientEmail,
  recipientName,
  commenterName,
  postUrl,
  commentContent
) => {
  const recipient = [{ email: recipientEmail }];

  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      subject: "New Comment on Your Post",
      html: commentNotificationEmailTemplate(
        recipientName,
        commenterName,
        postUrl,
        commentContent
      ),
      category: "comment_notification",
    });

    console.log("Comment Email sent successfully!", response);
  } catch (error) {
    throw error.message;
  }
};

export default sendCommentNotificationEmail;
