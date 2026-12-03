// 연도
document.getElementById("year").textContent = new Date().getFullYear();

// 서울 시간 시계
const clockEl = document.getElementById("clock");
function tick() {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Seoul",
  });
  clockEl.textContent = fmt.format(now);
}
tick();
setInterval(tick, 20000);

// 스크롤 시 상단 바 아래 선
const top = document.querySelector(".top");
const onScroll = () => top.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// 기록 항목 열고 닫기
document.querySelectorAll(".work").forEach((work) => {
  const head = work.querySelector(".work-head");
  head.addEventListener("click", () => {
    const open = work.dataset.open === "true";
    document.querySelectorAll('.work[data-open="true"]').forEach((other) => {
      other.dataset.open = "false";
    });
    work.dataset.open = open ? "false" : "true";
  });
});

// 부드러운 등장
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.transitionDelay = Math.min(i * 60, 180) + "ms";
      el.classList.add("in");
      io.unobserve(el);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
);
document.querySelectorAll(".block, .intro-meta").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});
