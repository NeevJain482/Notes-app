// const $ = (id) => document.getElementById(id);

// $("submit-btn").addEventListener("click", () => {
//   const topic = $("topic-input").value.trim();
//   const note = $("notes-textarea").value.trim();

//   if (!topic && !note) {
//     alert("Please enter a topic or note");
//     return;
//   }

//   // Clone template
//   const clone = $("template").content.cloneNode(true);

//   // Fill in content
//   clone.querySelector(".topic").innerText = topic || "Untitled";
//   clone.querySelector(".notes").innerText = note || "No content";

//   // Add delete functionality
//   clone.querySelector(".delete-btn").addEventListener("click", (e) => {
//     e.target.closest(".card").remove();
//   });

//   // Append to right container
//   $("right-container").appendChild(clone);

//   // Clear inputs
//   $("topic-input").value = "";
//   $("notes-textarea").value = "";
// });

const $ = (el) => document.getElementById(el);

$("submit-btn").addEventListener("click", () => {
  const topic = $("topic-input").value;
  const note = $("notes-textarea").value;
  if (!note && !topic) {
    alert("Either topic or notearea is empty");
    return;
  }
  const clone = $("template").content.cloneNode(true);
  clone.querySelector(".topic").innerText = topic || "Untitled";
  clone.querySelector(".notes").innerText = note || "No content";

  clone
    .querySelector(".delete-btn")
    .addEventListener("click", (e) => e.target.closest(".card").remove());

  $("right-container").appendChild(clone);
});
