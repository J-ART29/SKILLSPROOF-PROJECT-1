const projectTagline = "Unlocking displaced talent";
document.title = `${projectTagline} | SkillsProof`;

const skillCheckboxes = document.querySelectorAll('input[name="skill"]');
const skillCount = document.getElementById("skill-count");
const selectedSkills = document.getElementById("selected-skills");

function updateSkillSummary() {
  const checkedSkills = Array.from(skillCheckboxes).filter((checkbox) => checkbox.checked);
  const count = checkedSkills.length;

  skillCheckboxes.forEach((checkbox) => {
    checkbox.closest("label").classList.toggle("is-selected", checkbox.checked);
  });
  skillCount.textContent = `${count} ${count === 1 ? "skill" : "skills"} selected.`;
  selectedSkills.textContent = "";

  checkedSkills.forEach((checkbox) => {
    const item = document.createElement("li");
    item.textContent = checkbox.value;
    selectedSkills.appendChild(item);
  });
}

skillCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", updateSkillSummary);
});
