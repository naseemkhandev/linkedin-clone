import connectionAcceptedEmailTemplate from "../templates/connectionAcceptedEmailTemplate.js";

const sendConnectionAcceptedEmail = async (
  senderEmail,
  senderName,
  recipientName,
  profileUrl
) => {
  const recipient = [{ email: senderEmail }];

  try {
    const response = await mailtrapClient.send({
      from: sender,
      to: recipient,
      subject: `${recipientName} accepted your connection request`,
      html: connectionAcceptedEmailTemplate(
        senderName,
        recipientName,
        profileUrl
      ),
      category: "connection_accepted",
    });

    console.log("Connection Email sent successfully!", response);
  } catch (error) {
    throw error.message;
  }
};

export default sendConnectionAcceptedEmail;
