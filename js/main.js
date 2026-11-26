document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // Interactive Architecture Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      tabPanels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      const target = document.getElementById("tab-" + btn.dataset.tab);
      if (target) target.classList.add("active");
    });
  });

  // Simulated Live Telemetry Pulse
  const cpuText = document.getElementById("cpuText");
  const cpuBar = document.getElementById("cpuBar");
  const throughputVal = document.getElementById("throughputVal");

  setInterval(() => {
    const cpu = Math.floor(Math.random() * (34 - 18 + 1)) + 18;
    const gbps = (1.2 + Math.random() * 0.6).toFixed(2);
    if (cpuText && cpuBar) {
      cpuText.textContent = cpu + "%";
      cpuBar.style.width = cpu + "%";
    }
    if (throughputVal) {
      throughputVal.textContent = gbps + " Gbps";
    }
  }, 2800);

  // Interactive Demo Form Submission
  const demoForm = document.getElementById("demoForm");
  const formFeedback = document.getElementById("formFeedback");
  if (demoForm && formFeedback) {
    demoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName").value;
      const workload = document.getElementById("workload").value;
      formFeedback.textContent = `Thank you, ${name}. Our Solutions Architect team has logged your request for "${workload}" and will reach out shortly.`;
      demoForm.reset();
    });
  }
});
