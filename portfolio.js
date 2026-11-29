const portfolio = {
  github: "https://github.com/Thanhphong102",
  researchUrl: "https://user-frontend-chibo.vercel.app/",
  researchName: "Hệ thống Quản lý Chi bộ",
  researchDescription: "Website số hóa công tác chi bộ tại Trường Đại học Kỹ thuật – Công nghệ Cần Thơ, hỗ trợ quản lý hồ sơ, tài liệu và phân quyền người dùng.",
  researchRole: "",
};

const setLink = (id, value) => {
  if (!value) return;
  const url = new URL(value);
  if (url.protocol !== "https:" && url.protocol !== "http:") return;
  const link = document.getElementById(id);
  link.href = url.href;
  link.hidden = false;
};

const setCopy = (id, value) => {
  if (!value) return;
  const element = document.getElementById(id);
  element.textContent = value;
  element.hidden = false;
};

setLink("github-link", portfolio.github);
setLink("project-link", portfolio.researchUrl);
setCopy("project-details", portfolio.researchDescription);
setCopy("project-role", portfolio.researchRole);
if (portfolio.researchName) document.querySelector(".project h3").textContent = portfolio.researchName;

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove("reveal-pending");
      reveal.unobserve(entry.target);
    }
  }, { threshold: 0.14 });

  for (const section of document.querySelectorAll(".section")) {
    if (section.getBoundingClientRect().top < innerHeight) continue;
    section.classList.add("reveal-pending", "reveal-active");
    reveal.observe(section);
  }
}

