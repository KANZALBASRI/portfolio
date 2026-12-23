// Show the CV button only if docs/cv.pdf exists
const cv = document.getElementById("cv");
fetch("cv.pdf", { method: "HEAD" })
  .then((res) => { cv.hidden = !res.ok; })
  .catch(() => {});

// A link such as index.html#filewatch opens that project's details
function openFromHash() {
  const card = document.getElementById(location.hash.slice(1));
  const details = card && card.querySelector("details");
  if (details) details.open = true;
}
window.addEventListener("hashchange", openFromHash);
openFromHash();
