import type { ContactFormData } from "./contact-schema";

export function createContactEmail(data: ContactFormData) {
  const text = `
New Contact Form Submission

Full Name:
${data.fullName}

${
  data.company
    ? `Company:
${data.company}

`
    : ""
}

Email:
${data.email}

Mobile:
${data.phone}

Subject:
${data.subject}

Message:
${data.message}

Submitted from:
https://dlar-system.com/contact
`;

  const html = `
<!DOCTYPE html>
<html>
<body
  style="
    margin:0;
    padding:30px;
    background:#f8fafc;
    font-family:Arial,sans-serif;
    color:#0f172a;
  "
>
  <div
    style="
      max-width:700px;
      margin:auto;
      background:white;
      border-radius:16px;
      overflow:hidden;
      border:1px solid #e2e8f0;
    "
  >

    <div
      style="
        background:#004AAD;
        padding:24px;
        color:white;
      "
    >
      <h2 style="margin:0;">
        DLAR System Form Submission
      </h2>
    </div>


    <div style="padding:30px;">

      <p>
        <strong>Full Name:</strong><br />
        ${data.fullName}
      </p>


      ${
        data.company
          ? `
      <p>
        <strong>Company:</strong><br />
        ${data.company}
      </p>
      `
          : ""
      }


      <p>
        <strong>Email:</strong><br />
        ${data.email}
      </p>


      <p>
        <strong>Mobile:</strong><br />
        ${data.phone}
      </p>


      <p>
        <strong>Subject:</strong><br />
        ${data.subject}
      </p>


      <hr />


      <p>
        <strong>Message:</strong>
      </p>


      <div
        style="
          background:#f8fafc;
          padding:16px;
          border-radius:8px;
          border:1px solid #e2e8f0;
          white-space:pre-wrap;
        "
      >
        ${data.message.replace(/\n/g, "<br />")}
      </div>


    </div>


    <div
      style="
        padding:20px;
        background:#f8fafc;
        color:#64748b;
        font-size:13px;
        text-align:center;
      "
    >
      Submitted via DLAR Business Hub Contact Form
    </div>


  </div>
</body>
</html>
`;

  return {
    text,
    html,
  };
}
