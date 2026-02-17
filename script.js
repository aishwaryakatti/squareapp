(function () {
    const inputA = document.getElementById('input-a');
    const inputB = document.getElementById('input-b');
    const visualizeBtn = document.getElementById('visualize-btn');
    const formulaDisplay = document.getElementById('formula-display');

    // Stages
    const stage1 = document.getElementById('stage-1');
    const stage2 = document.getElementById('stage-2');
    const stage3 = document.getElementById('stage-3');

    let timeoutIds = [];

    // Helper to clear pending animations
    function clearAnimations() {
        timeoutIds.forEach(id => clearTimeout(id));
        timeoutIds = [];
    }

    // Helper to create shape div
    function createShape(w, h, t, l, cls, txt) {
        const div = document.createElement('div');
        div.className = `shape ${cls}`;
        div.style.width = `${w}px`;
        div.style.height = `${h}px`;
        div.style.top = `${t}px`;
        div.style.left = `${l}px`;

        // Dynamic text sizing
        const minDim = Math.min(w, h);
        if (minDim < 25) {
            // No text if too tiny
        } else if (minDim < 40) {
            div.style.fontSize = '0.6rem';
            div.innerHTML = `<span class="shape-label">${txt}</span>`;
        } else {
            div.innerHTML = `<span class="shape-label">${txt}</span>`;
        }
        return div;
    }

    function runVisualization() {
        clearAnimations();

        // Reset DOM
        [stage1, stage2, stage3].forEach(el => el.innerHTML = '');
        formulaDisplay.classList.remove('visible');
        formulaDisplay.innerHTML = '';

        const a = parseInt(inputA.value);
        const b = parseInt(inputB.value);

        // Validation
        if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
            alert("Please enter valid positive integers.");
            return;
        }
        // Constraint: a >= b (Strict a > b requested initially, but relaxed to >= later)
        if (a < b) {
            alert("Value 'a' must be greater than or equal to 'b'.");
            return;
        }

        // Calculation
        // Responsive Scaling: Fit (a+b) into the canvas width
        const canvasSize = stage1.clientWidth;
        const total = a + b;
        const scale = canvasSize / total;

        // Pre-calc pixel dimensions
        const pxA = a * scale;
        const pxB = b * scale;

        // -----------------------
        // STAGE 1: Squares Only
        // -----------------------
        // Top-Left: a^2
        const s1_sqA = createShape(pxA, pxA, 0, 0, 'color-a', `${a}×${a}`);
        // Bottom-Right: b^2 (at top=pxA, left=pxA)
        const s1_sqB = createShape(pxB, pxB, pxA, pxA, 'color-b', `${b}×${b}`);

        stage1.appendChild(s1_sqA);
        stage1.appendChild(s1_sqB);

        // Animate Stage 1
        timeoutIds.push(setTimeout(() => {
            s1_sqA.classList.add('visible');
            s1_sqB.classList.add('visible');
        }, 100));

        // -----------------------
        // STAGE 2: Add Rectangles
        // -----------------------
        timeoutIds.push(setTimeout(() => {
            // Re-create squares (appear instantly)
            const s2_sqA = createShape(pxA, pxA, 0, 0, 'color-a', `${a}×${a}`);
            const s2_sqB = createShape(pxB, pxB, pxA, pxA, 'color-b', `${b}×${b}`);
            s2_sqA.classList.add('visible');
            s2_sqB.classList.add('visible');
            stage2.appendChild(s2_sqA);
            stage2.appendChild(s2_sqB);

            // Add Rectangles
            // Rect 1: Top-Right (width=b, height=a)
            const s2_r1 = createShape(pxB, pxA, 0, pxA, 'color-ab', `${a}×${b}`);
            // Rect 2: Bottom-Left (width=a, height=b)
            const s2_r2 = createShape(pxA, pxB, pxA, 0, 'color-ab', `${a}×${b}`);

            stage2.appendChild(s2_r1);
            stage2.appendChild(s2_r2);

            // Sequential appearance for rects
            timeoutIds.push(setTimeout(() => s2_r1.classList.add('visible'), 300));
            timeoutIds.push(setTimeout(() => s2_r2.classList.add('visible'), 1200));

        }, 1500));

        // -----------------------
        // STAGE 3: Final Combined
        // -----------------------
        timeoutIds.push(setTimeout(() => {
            const pxTotal = total * scale;
            const s3_full = createShape(pxTotal, pxTotal, 0, 0, 'color-ab-final', `(${a}+${b})²<br>= ${total}×${total}`);

            stage3.appendChild(s3_full);
            requestAnimationFrame(() => s3_full.classList.add('visible'));

            // Show Formula text
            const a2 = a * a;
            const b2 = b * b;
            const ab2 = 2 * a * b;
            const res = total * total;

            formulaDisplay.innerHTML = `
                <div>
                    (${a} + ${b})² = ${a}² + ${b}² + 2(${a}×${b})<br>
                    <strong>${total}² = ${a2} + ${b2} + ${ab2} = ${res}</strong>
                </div>
            `;
            formulaDisplay.classList.add('visible');

        }, 3500));
    }

    visualizeBtn.addEventListener('click', runVisualization);

    // Auto-run on load for demo? 
    // runVisualization();
})();
