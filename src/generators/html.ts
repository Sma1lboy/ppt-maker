export function generateNavigatorHTML(slides: string[]): string {
	const iframeSlides = slides
		.map(
			(_, index) =>
				`<iframe id="slide-${index}" class="slide" srcdoc=""></iframe>`,
		)
		.join("\n");

	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Presentation</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: #000;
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
      width: 100%;
      height: 100%;
      border: none;
      display: none;
    }

    .slide.active {
      display: block;
    }

    .controls {
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 20px;
      align-items: center;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 15px 30px;
      border-radius: 50px;
      z-index: 1000;
    }

    .btn {
      background: rgba(255, 255, 255, 0.2);
      color: #fff;
      border: none;
      padding: 10px 20px;
      border-radius: 25px;
      cursor: pointer;
      font-size: 1rem;
      transition: all 0.3s;
    }

    .btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.3);
      transform: scale(1.05);
    }

    .btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }

    .counter {
      color: #fff;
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
      background: #fff;
      transition: width 0.3s;
      z-index: 1000;
    }
  </style>
</head>
<body>
  <div class="progress-bar" id="progress"></div>
  <div class="container">
    ${iframeSlides}
  </div>
  <div class="controls">
    <button class="btn" id="prevBtn">← Prev</button>
    <span class="counter" id="counter">1 / ${slides.length}</span>
    <button class="btn" id="nextBtn">Next →</button>
  </div>

  <script>
    const slidesData = ${JSON.stringify(slides)};
    let currentSlide = 0;
    const totalSlides = slidesData.length;
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const counter = document.getElementById('counter');
    const progress = document.getElementById('progress');

    slidesData.forEach((html, index) => {
      const iframe = document.getElementById(\`slide-\${index}\`);
      iframe.srcdoc = html;
    });

    function showSlide(index) {
      document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
      document.getElementById(\`slide-\${index}\`).classList.add('active');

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
