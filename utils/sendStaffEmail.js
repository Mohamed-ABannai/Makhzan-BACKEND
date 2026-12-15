const transporter = require('../config/mailer');

const escapeHtml = (value) => {
    return String(value || '')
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
    const loginUrl = `${process.env.FRONTEND_URL}/sign-in`;
    const year = new Date().getFullYear();

    await transporter.sendMail({
        from: `"Makhzan ERP" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: 'Welcome to Makhzan ERP - Your Staff Account',

        text: `
Hello ${firstName || username},

Your Makhzan ERP staff account has been created.

Username: ${username}
Password: ${password}
Role: Staff

Sign in: ${loginUrl}

Please keep your login credentials secure.

Best regards,
Makhzan ERP Team
        `,

        html: `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to Makhzan ERP</title>
</head>

<body style="margin:0; padding:0; background:#f3f1f7; font-family:Arial,sans-serif;">

    <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
        <tr>
            <td align="center" style="padding:30px 15px;">

                <table width="100%" cellpadding="0" cellspacing="0"
                    role="presentation"
                    style="max-width:600px; background:#ffffff; border-radius:16px; overflow:hidden;">

                    <tr>
                        <td align="center"
                            style="background:#4a2e7f; padding:40px 25px;">

                            <div style="background:#ffffff; color:#4a2e7f; width:64px; height:64px; line-height:64px; border-radius:14px; font-size:36px; font-weight:bold;">
                                M
                            </div>

                            <h1 style="color:#ffffff; font-size:28px; margin:18px 0 8px;">
                                Makhzan ERP
                            </h1>

                            <p style="color:#ded2ef; font-size:14px; margin:0;">
                                Warehouse Management System
                            </p>

                        </td>
                    </tr>

                    <tr>
                        <td style="padding:32px;">

                            <h2 style="color:#211a30; font-size:25px; margin:0 0 20px;">
                                Welcome to the team!
                            </h2>

                            <p style="color:#51495c; font-size:15px; line-height:1.7;">
                                Hello <strong>${name}</strong>,
                            </p>

                            <p style="color:#51495c; font-size:15px; line-height:1.7;">
                                Your staff account has been successfully created.
                                You're now ready to access your Makhzan ERP workspace.
                            </p>

                            <table width="100%" cellpadding="0" cellspacing="0"
                                role="presentation"
                                style="background:#f8f5fc; border:1px solid #e5ddef; border-radius:12px; margin:25px 0;">

                                <tr>
                                    <td style="padding:20px;">

                                        <h3 style="color:#4a2e7f; font-size:16px; margin:0 0 18px;">
                                            Your login credentials
                                        </h3>

                                        <div style="border-top:1px solid #e5ddef; padding:16px 0;">
                                            <p style="color:#81798e; font-size:12px; margin:0 0 7px;">
                                                USERNAME
                                            </p>

                                            <strong style="color:#211a30; font-size:16px;">
                                                ${safeUsername}
                                            </strong>
                                        </div>

                                        <div style="border-top:1px solid #e5ddef; padding:16px 0;">
                                            <p style="color:#81798e; font-size:12px; margin:0 0 7px;">
                                                PASSWORD
                                            </p>

                                            <strong style="color:#211a30; font-size:16px;">
                                                ${safePassword}
                                            </strong>
                                        </div>

                                        <div style="border-top:1px solid #e5ddef; padding:16px 0 0;">
                                            <p style="color:#81798e; font-size:12px; margin:0 0 7px;">
                                                ACCOUNT ROLE
                                            </p>

                                            <span style="display:inline-block; background:#eee8f7; color:#4a2e7f; padding:6px 14px; border-radius:6px; font-size:13px; font-weight:bold;">
                                                Staff
                                            </span>
                                        </div>

                                    </td>
                                </tr>

                            </table>

                            <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
                                <tr>
                                    <td align="center"
                                        style="background:#4a2e7f; border-radius:8px;">

                                        <a href="${escapeHtml(loginUrl)}"
                                            style="display:block; padding:16px 20px; color:#ffffff; text-decoration:none; font-size:15px; font-weight:bold;">
                                            Access Your Workspace &rarr;
                                        </a>

                                    </td>
                                </tr>
                            </table>

                            <div style="background:#fff8ed; border:1px solid #fed7aa; border-radius:8px; padding:16px; margin-top:25px;">

                                <strong style="color:#92400e; font-size:14px;">
                                    Security reminder
                                </strong>

                                <p style="color:#92400e; font-size:13px; line-height:1.7; margin:8px 0 0;">
                                    Keep your login credentials private and do not share them with anyone.
                                </p>

                            </div>

                            <p style="color:#51495c; font-size:14px; line-height:1.7; margin-top:25px;">
                                If you need any assistance, please contact your system administrator.
                            </p>

                            <p style="color:#51495c; font-size:14px; line-height:1.7; margin-top:25px;">
                                Best regards,<br>
                                <strong style="color:#4a2e7f;">
                                    Makhzan ERP Team
                                </strong>
                            </p>

                        </td>
                    </tr>

                    <tr>
                        <td align="center"
                            style="background:#faf9fc; border-top:1px solid #e5e7eb; padding:25px;">

                            <h3 style="color:#4a2e7f; font-size:15px; margin:0 0 8px;">
                                MAKHZAN ERP
                            </h3>

                            <p style="color:#81798e; font-size:12px; margin:0 0 18px;">
                                Manage smarter. Operate better.
                            </p>

                            <p style="color:#81798e; font-size:11px; margin:6px 0;">
                                &copy; ${year} Makhzan ERP. All rights reserved.
                            </p>

                            <p style="color:#81798e; font-size:11px; margin:6px 0;">
                                This is an automated email. Please do not reply.
                            </p>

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