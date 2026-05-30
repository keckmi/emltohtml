function sanitize(text) {
  return (text || "Unknown")
    .replace(/@/g, "(at)")
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\s+/g, "_")
    .trim();
}

function buildFileName({ date, sender, subject, ext }) {
  return ext
  ? `${date}_${sanitize(sender)}_${sanitize(subject)}.${ext}`
  : `${date}_${sanitize(sender)}_${sanitize(subject)}`;
}

module.exports = { buildFileName };