import type { Presentation } from "../types/index.js";

const THEMES = {
	dark: {
		bg: "#1a1a2e",
		text: "#eee",
		accent: "#0f3460",
		highlight: "#16213e",
	},
	light: {
		bg: "#f8f9fa",
		text: "#212529",
		accent: "#007bff",
		highlight: "#e9ecef",
	},
	blue: {
		bg: "#0d1b2a",
		text: "#e0e1dd",
		accent: "#1b263b",
		highlight: "#415a77",
	},
};

export function generateHTML(
	presentation: Presentation,
	theme: "dark" | "light" | "blue" = "dark",
): string {
	const colors = THEMES[theme];

	const slidesHTML = presentation.slides
		.map(
			(slide, index) => `
    <section class="slide" data-index="${index}">
      <h1 class="slide-title">${escapeHtml(slide.title)}</h1>
      <div class="slide-content">
        ${slide.content
					.map(
						(point) => `<div class="content-point">${escapeHtml(point)}</div>`,
					)
					.join("")}
      </div>
      ${slide.notes ? `<aside class="notes">${escapeHtml(slide.notes)}</aside>` : ""}
    </section>
  `,
		)
		.join("");

	return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(presentation.title)}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: ${colors.bg};
      color: ${colors.text};
      overflow: hidden;
      height: 100vh;
    }

    .container {
      width: 100%;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .slide {
      width: 90%;
      max-width: 1200px;
      height: 80vh;
      padding: 60px;
      display: none;
      flex-direction: column;
      justify-content: center;
      animation: fadeIn 0.5s ease-in;
    }

    .slide.active {
      display: flex;
    }

    .slide-title {
      font-size: 3.5rem;
      font-weight: 700;
      margin-bottom: 60px;
      color: ${colors.text};
      text-align: center;
      line-height: 1.2;
    }

    .slide-content {
      display: flex;
      flex-direction: column;
      gap: 30px;
      font-size: 1.8rem;
      line-height: 1.6;
    }

    .content-point {
      padding: 20px 30px;
      background: ${colors.highlight};
      border-left: 5px solid ${colors.accent};
      border-radius: 8px;
      transition: transform 0.2s;
    }

    .content-point:hover {
      transform: translateX(10px);
    }

    .notes {
      display: none;
    }

    .controls {
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 20px;
      align-items: center;
      background: ${colors.highlight};
      padding: 15px 30px;
      border-radius: 50px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    }

    .btn {
      background: ${colors.accent};
      color: ${colors.text};
      border: none;
      padding: 10px 20px;
      border-radius: 25px;
      cursor: pointer;
      font-size: 1rem;
      transition: all 0.3s;
    }

    .btn:hover {
      opacity: 0.8;
      transform: scale(1.05);
    }

    .btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .counter {
      font-size: 1.1rem;
      font-weight: 600;
      min-width: 80px;
      text-align: center;
    }

    .progress-bar {
      position: fixed;
      top: 0;
      left: 0;
      height: 4px;
      background: ${colors.accent};
      transition: width 0.3s;
      z-index: 1000;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 768px) {
      .slide {
        padding: 30px;
      }
      .slide-title {
        font-size: 2rem;
        margin-bottom: 30px;
      }
      .slide-content {
        font-size: 1.2rem;
        gap: 15px;
      }
      .content-point {
        padding: 15px 20px;
      }
    }
  </style>
</head>
<body>
  <div class="progress-bar" id="progress"></div>

  <div class="container">
    ${slidesHTML}
  </div>

  <div class="controls">
    <button class="btn" id="prevBtn">← 上一页</button>
    <span class="counter" id="counter">1 / ${presentation.slides.length}</span>
    <button class="btn" id="nextBtn">下一页 →</button>
  </div>

  <script>
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const counter = document.getElementById('counter');
    const progress = document.getElementById('progress');

    function showSlide(index) {
      slides.forEach(s => s.classList.remove('active'));
      slides[index].classList.add('active');

      counter.textContent = \`\${index + 1} / \${totalSlides}\`;
      progress.style.width = \`\${((index + 1) / totalSlides) * 100}%\`;

      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === totalSlides - 1;
    }

    function nextSlide() {
      if (currentSlide < totalSlides - 1) {
        currentSlide++;
        showSlide(currentSlide);
      }
    }

    function prevSlide() {
      if (currentSlide > 0) {
        currentSlide--;
        showSlide(currentSlide);
      }
    }

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'Home') {
        currentSlide = 0;
        showSlide(currentSlide);
      } else if (e.key === 'End') {
        currentSlide = totalSlides - 1;
        showSlide(currentSlide);
      }
    });

    showSlide(0);
  </script>
</body>
</html>`;
}

function escapeHtml(text: string): string {
	const map: Record<string, string> = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#039;",
	};
	return text.replace(/[&<>"']/g, (m) => map[m]);
}
