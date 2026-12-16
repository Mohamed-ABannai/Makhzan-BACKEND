
const transporter = require('../config/mailer');

const escapeHtml = (value) => {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
};

const sendStaffEmail = async (email, username, password, firstName) => {
    const name = escapeHtml(firstName || username);
    const safeUsername = escapeHtml(username);
    const safePassword = escapeHtml(password);
    const loginUrl = new URL('/sign-in', process.env.CLIENT_URL).href;
    const safeLoginUrl = escapeHtml(loginUrl);
    const logoUrl = 'https://i.imgur.com/kehrFuJ.png';
    const year = new Date().getFullYear();

    await transporter.sendMail({
        from: `"Makhzan ERP" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Makhzan ERP - Your staff account is ready',

        text: `
Hello ${firstName || username},

Your Makhzan ERP staff account has been successfully created.

Username: ${username}
Password: ${password}
Account Role: Staff

Access your workspace:
${loginUrl}

Security Reminder:
Keep your login credentials confidential.
Do not share your password or forward this email.

If you need assistance, please contact your system administrator.

Best regards,
Makhzan ERP Team
        `,

        html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Makhzan ERP - Staff Account</title>

    <style>
        @media only screen and (max-width:600px) {
            .email-content {
                padding:26px 20px !important;
            }

            .email-title {
                font-size:25px !important;
            }

            .email-header {
                padding:28px 20px !important;
            }
        }
    </style>
</head>

<body style="margin:0; padding:0; background:#e9e2f3; font-family:Arial,Helvetica,sans-serif; color:#211a30;">

    <div style="display:none; max-height:0; overflow:hidden; opacity:0;">
        Your staff account has been created. Sign in to access your Makhzan ERP workspace.
    </div>

    <table width="100%" cellpadding="0" cellspacing="0"
        role="presentation" bgcolor="#e9e2f3">

        <tr>
            <td align="center" style="padding:28px 12px;">

                <table width="100%" cellpadding="0" cellspacing="0"
                    role="presentation"
                    style="max-width:600px; background:#f5f1fa; border:1px solid #dcd2eb; border-radius:16px; overflow:hidden;">

                    <tr>
                        <td align="center" bgcolor="#4a2e7f"
                            class="email-header"
                            style="padding:36px 24px; border-radius:15px 15px 0 0;">

                            <table cellpadding="0" cellspacing="0"
                                role="presentation">

                                <tr>
                                    <td align="center" bgcolor="#ffffff"
                                        style="background:#ffffff; padding:12px; border-radius:18px;">

                                        <img
                                            src="${logoUrl}"
                                            alt="Makhzan ERP Logo"
                                            width="100"
                                            border="0"
                                            style="display:block; width:100px; max-width:100%; height:auto; border:0;"
                                        />

                                    </td>
                                </tr>

                            </table>

                            <h1 style="margin:20px 0 8px; color:#ffffff; font-size:28px; font-weight:700; letter-spacing:-0.5px;">
                                Makhzan ERP
                            </h1>

                            <p style="margin:0; color:#e9dff7; font-size:14px; line-height:1.6;">
                                Warehouse Management System
                            </p>

                            <table cellpadding="0" cellspacing="0"
                                role="presentation"
                                style="margin-top:20px;">

                                <tr>
                                    <td bgcolor="#624492"
                                        style="padding:8px 16px; border:1px solid #8064ad; border-radius:20px; color:#ffffff; font-size:11px; font-weight:700; letter-spacing:1px;">
                                        STAFF ACCOUNT
                                    </td>
                                </tr>

                            </table>

                        </td>
                    </tr>

                    <tr>
                        <td class="email-content" bgcolor="#f5f1fa"
                            style="padding:34px 36px;">

                            <h2 class="email-title"
                                style="margin:0 0 20px; color:#4a2e7f; font-size:29px; line-height:1.3; letter-spacing:-0.5px;">
                                Welcome to the team!
                            </h2>

                            <p style="margin:0 0 12px; color:#211a30; font-size:15px; line-height:1.7;">
                                Hello <strong>${name}</strong>,
                            </p>

                            <p style="margin:0 0 26px; color:#51495c; font-size:15px; line-height:1.7;">
                                Your staff account has been successfully created.
                                You're now ready to access your Makhzan ERP workspace
                                and manage your daily warehouse operations.
                            </p>

                            <table width="100%" cellpadding="0" cellspacing="0"
                                role="presentation"
                                style="background:#eee8f7; border:1px solid #dcd2eb; border-radius:12px; overflow:hidden;">

                                <tr>
                                    <td bgcolor="#e2d8f1"
                                        style="padding:18px 20px; border-radius:11px 11px 0 0; border-bottom:1px solid #dcd2eb;">

                                        <h3 style="margin:0 0 5px; color:#4a2e7f; font-size:17px;">
                                            Your login credentials
                                        </h3>

                                        <p style="margin:0; color:#6f627f; font-size:12px; line-height:1.5;">
                                            Use the details below to access your account.
                                        </p>

                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:18px 20px; border-bottom:1px solid #dcd2eb;">

                                        <p style="margin:0 0 8px; color:#6f627f; font-size:11px; font-weight:700; letter-spacing:0.8px;">
                                            USERNAME
                                        </p>

                                        <p style="margin:0; color:#211a30; font-size:17px; font-weight:700; word-break:break-word; white-space:pre-wrap;">${safeUsername}</p>

                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:18px 20px; border-bottom:1px solid #dcd2eb;">

                                        <p style="margin:0 0 8px; color:#6f627f; font-size:11px; font-weight:700; letter-spacing:0.8px;">
                                            PASSWORD
                                        </p>

                                        <p style="margin:0; color:#211a30; font-family:Consolas,'Courier New',monospace; font-size:17px; font-weight:700; word-break:break-word; white-space:pre-wrap;">${safePassword}</p>

                                    </td>
                                </tr>

                                <tr>
                                    <td style="padding:18px 20px;">

                                        <p style="margin:0 0 10px; color:#6f627f; font-size:11px; font-weight:700; letter-spacing:0.8px;">
                                            ACCOUNT ROLE
                                        </p>

                                        <span style="display:inline-block; padding:7px 16px; background:#4a2e7f; color:#ffffff; border-radius:6px; font-size:13px; font-weight:700;">
                                            Staff
                                        </span>

                                    </td>
                                </tr>

                            </table>

                            <table width="100%" cellpadding="0" cellspacing="0"
                                role="presentation" style="margin-top:25px;">

                                <tr>
                                    <td align="center" bgcolor="#4a2e7f"
                                        style="border-radius:9px;">

                                        <a href="${safeLoginUrl}"
                                            style="display:block; padding:17px 20px; border:1px solid #4a2e7f; border-radius:9px; color:#ffffff; text-decoration:none; font-size:15px; font-weight:700;">
                                            Access Your Workspace &rarr;
                                        </a>

                                    </td>
                                </tr>

                            </table>

                            <table width="100%" cellpadding="0" cellspacing="0"
                                role="presentation"
                                style="margin-top:25px; background:#fff4e5; border:1px solid #f4d5a5; border-left:4px solid #d48a27; border-radius:9px;">

                                <tr>
                                    <td style="padding:18px;">

                                        <h3 style="margin:0 0 9px; color:#92400e; font-size:14px;">
                                            Security Reminder
                                        </h3>

                                        <p style="margin:0; color:#854d20; font-size:13px; line-height:1.7;">
                                            Keep your login credentials confidential.
                                            Do not share your password or forward
                                            this email to anyone.
                                        </p>

                                    </td>
                                </tr>

                            </table>

                            <p style="margin:25px 0 20px; color:#51495c; font-size:14px; line-height:1.7;">
                                If you need any assistance, please contact your
                                system administrator.
                            </p>

                            <p style="margin:0; color:#51495c; font-size:14px; line-height:1.7;">
                                Best regards,<br>
                                <strong style="color:#4a2e7f;">
                                    Makhzan ERP Team
                                </strong>
                            </p>

                        </td>
                    </tr>

                    <tr>
                        <td align="center" bgcolor="#4a2e7f"
                            style="padding:28px 20px; border-radius:0 0 15px 15px;">

                            <h3 style="margin:0 0 8px; color:#ffffff; font-size:17px;">
                                Makhzan ERP
                            </h3>

                            <p style="margin:0 0 8px; color:#e9dff7; font-size:12px;">
                                Warehouse Management System
                            </p>

                            <p style="margin:0 0 20px; color:#e9dff7; font-size:12px;">
                                Manage smarter. Operate better.
                            </p>

                            <table width="100%" cellpadding="0" cellspacing="0"
                                role="presentation">

                                <tr>
                                    <td align="center" style="border-top:1px solid #765b9e; padding-top:18px; text-align:center;">

                                    <p style="margin:0 0 7px; color:#ded2ef; font-size:11px; line-height:1.6;">
                                        &copy; ${year} Makhzan ERP. All rights reserved.
                                    </p>

                                    <p style="margin:0; color:#ded2ef; font-size:11px; line-height:1.6;">
                                        This is an automated account notification.
                                    </p>

                                    </td>
                                </tr>

                            </table>

                        </td>
                    </tr>

                </table>

            </td>
        </tr>

    </table>

</body>
</html>
        `
    });
};

module.exports = sendStaffEmail;