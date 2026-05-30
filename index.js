const fs = require("fs");
const path = require("path");
const { simpleParser } = require("mailparser");
const { buildFileName } = require("./filename");

async function run() {
  const inputPath = process.argv[2];

  if (!inputPath) {
    console.log("Usage: node index.js file.eml");
    return;
  }

  console.log("Loading:", inputPath);

  // ===============================
  // 1. READ + PARSE
  // ===============================
  const emlBuffer = fs.readFileSync(inputPath);
  const mail = await simpleParser(emlBuffer);

  const date = mail.date?.toISOString().slice(0, 10).replace(/-/g, ".");
  const sender = mail.from?.value?.[0]?.address || mail.from?.text;
  const subject = mail.subject;

  // ===============================
  // 2. BUILD FILE NAME (shared base)
  // ===============================
  const dir = path.dirname(inputPath);

  // base WITHOUT extension
  const base = buildFileName({
    date,
    sender,
    subject,
    ext: ""   // important: no extension here
  }).replace(/\.$/, ""); // safety if trailing dot appears

  const htmlPath = path.join(dir, base + ".html");
  const emlPath = path.join(dir, base + ".eml");

  // ===============================
  // 3. BUILD HTML
  // ===============================
  let html = mail.html || mail.textAsHtml || "<p>No HTML found</p>";

  // ---- CID images ----
  if (mail.attachments?.length) {
    for (const att of mail.attachments) {
      if (att.contentType?.startsWith("image/") && att.cid) {
        const base64 = att.content.toString("base64");

        html = html.replaceAll(
          `cid:${att.cid}`,
          `data:${att.contentType};base64,${base64}`
        );
      }
    }
  }

  // ---- remote images (optional) ----
  html = html.replace(
    /src="(https?:\/\/[^"]+)"/g,
    (m, url) => `src="${url}"`
  );

  // ===============================
  // 4. OUTPUT FILES
  // ===============================
  fs.renameSync(inputPath, emlPath);
  fs.writeFileSync(htmlPath, html);

  const sizeMB = (fs.statSync(htmlPath).size / 1024 / 1024).toFixed(2);

  console.log("DONE ✔");
  console.log("EML:", emlPath);
  console.log("HTML:", htmlPath);
  console.log("Size:", sizeMB, "MB");
}

run();