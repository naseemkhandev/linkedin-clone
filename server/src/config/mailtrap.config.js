import { MailtrapClient } from "mailtrap";

import { config } from "./config.js";

export const mailtrapClient = new MailtrapClient({
  token: config.mailtrapToken,
});

export const sender = {
  email: config.mailtrapEmail,
  name: config.mailtrapName,
};
