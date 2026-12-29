"use strict";
const plans = {
 student: ["Your student action plan", ["Shortlist two courses or careers that interest you.", "Compare what you would study, the cost, and the work each could lead to.", "Ask a current student or graduate one question before you decide."]],
 professional: ["Your career change action plan", ["Pick one target role and look at three job descriptions for it.", "List the skills you already have and identify one gap you can work on.", "Update one résumé achievement or work sample to show your fit."]],
 skills: ["Your practical skills action plan", ["Pick one tool such as Excel, Power BI, Python, or R.", "Use a small practice dataset to answer one business question.", "Write a short summary of what you did and what you found."]]
};
const stage = document.querySelector("#stage");
const result = document.querySelector("#plan-result");
function showPlan() {
 const [title, actions] = plans[stage.value];
 const heading = document.createElement("h3");
 heading.textContent = title;
 const list = document.createElement("ol");
 for (const action of actions) {
  const item = document.createElement("li");
  item.textContent = action;
  list.append(item);
 }
 result.replaceChildren(heading, list);
}
document.querySelector("#career-form").addEventListener("submit", (event) => {
 event.preventDefault();
 showPlan();
});
for (const link of document.querySelectorAll("[data-track]")) {
 link.addEventListener("click", () => {
  stage.value = link.dataset.track;
  showPlan();
 });
}
