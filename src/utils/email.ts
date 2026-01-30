// src/utils/email.ts


import nodemailer from "nodemailer";
import handlebars from "handlebars";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { env } from "../config/env";



const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.email.user,
    pass: env.email.pass,
  },
});

export const sendAccountCreationEmail = async (
  to: string,
  name: string,
  tempPassword: string
) => {
  const templatePath = path.join(
    __dirname,
    "../templates/email/account-creation.hbs"
  );

  const source = await readFile(templatePath, "utf-8");
  const template = handlebars.compile(source);

  const html = template({
    name,
    email: to,
    tempPassword,
    appUrl: env.appUrl,
  });

  await transporter.sendMail({
    from: `"Audio Labelling System" <${env.email.user}>`,
    to,
    subject: "Your account has been created",
    html,
  });
};


// export const sendNewPassword = async (to: string, tempPassword: string) => {
//   const templatePath = path.join(
//     __dirname,
//     "../templates/email/account-creation.hbs"
//   );

//   const source = await readFile(templatePath, "utf-8");
//   const template = handlebars.compile(source);

//   const html = template({
//     email: to,
//     tempPassword,
//     appUrl: env.appUrl,
//   });

//   await transporter.sendMail({
//     from: `"Meter Monitoring" <${env.smtp.from}>`,
//     to,
//     subject: "Your New Password",
//     html,
//   });
// };
