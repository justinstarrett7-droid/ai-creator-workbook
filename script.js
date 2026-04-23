// ============================================
// AI Creator Workbook — Shared JavaScript
// ============================================

// Smart hub navigation — remembers which version of the hub the user entered from
(function() {
    // If this page is the bumper hub, flag it
    const path = window.location.pathname;
    if (path.endsWith('index-bump.html') || path.endsWith('index-bump')) {
        sessionStorage.setItem('hub_version', 'bump');
    } else if (path.endsWith('index.html') || path.endsWith('/') || path === '') {
        sessionStorage.setItem('hub_version', 'base');
    }

    // Rewrite all "back to hub" links based on which hub they came from
    document.addEventListener('DOMContentLoaded', () => {
        const hubVersion = sessionStorage.getItem('hub_version') || 'base';
        const targetHub = hubVersion === 'bump' ? 'index-bump.html' : 'index.html';

        // Find all links pointing to index.html and rewrite them if user came from bump hub
        if (hubVersion === 'bump') {
            document.querySelectorAll('a[href="index.html"]').forEach(link => {
                link.setAttribute('href', targetHub);
            });
        }
    });
})();

// Toggle prompt boxes
document.addEventListener('click', (e) => {
    const header = e.target.closest('.prompt-header');
    if (header) {
        const box = header.closest('.prompt-box');
        box.classList.toggle('open');
        const toggle = box.querySelector('.prompt-toggle');
        if (toggle) {
            toggle.textContent = box.classList.contains('open') ? 'Collapse ▲' : 'Expand ▼';
        }
    }
});

// Copy buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('copy-btn')) {
        const box = e.target.closest('.prompt-inner');
        const pre = box.querySelector('pre');
        const text = pre.textContent;
        navigator.clipboard.writeText(text).then(() => {
            e.target.textContent = '✓ Copied!';
            e.target.classList.add('copied');
            setTimeout(() => {
                e.target.textContent = '📋 Copy Prompt';
                e.target.classList.remove('copied');
            }, 2000);
        });
        e.stopPropagation();
    }
});

// Checklist items
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('check')) {
        const item = e.target.closest('.checklist-item');
        const isDone = e.target.classList.toggle('done');
        item.classList.toggle('done', isDone);
        e.target.textContent = isDone ? '✓' : '';
    }
});

// ==================== AdSense Calculator ====================
function initCalculator() {
    const salaryInput = document.getElementById('calc-salary');
    const cpmInput = document.getElementById('calc-cpm');
    const videosInput = document.getElementById('calc-videos');
    const viewsInput = document.getElementById('calc-views');

    if (!salaryInput) return;

    function calculate() {
        const salary = parseFloat(salaryInput.value) || 0;
        const cpm = parseFloat(cpmInput.value) || 0;
        const videosPerMonth = parseFloat(videosInput.value) || 0;
        const viewsPerVideo = parseFloat(viewsInput.value) || 0;

        // YouTube pays 55% of CPM as RPM roughly
        const rpm = cpm * 0.55;
        const viewsNeeded = rpm > 0 ? Math.ceil((salary * 1000) / rpm) : 0;
        const viewsPerMonth = videosPerMonth * viewsPerVideo;
        const monthlyEarnings = (viewsPerMonth / 1000) * rpm;
        const viewsPerVideoNeeded = videosPerMonth > 0 ? Math.ceil(viewsNeeded / videosPerMonth) : 0;

        // Timeline estimate based on typical growth curves
        let timeline = '—';
        if (viewsPerVideoNeeded > 0 && viewsPerVideo > 0) {
            const ratio = viewsPerVideoNeeded / viewsPerVideo;
            if (ratio <= 1) timeline = "You're already there!";
            else if (ratio <= 2) timeline = "2-4 months with consistent output";
            else if (ratio <= 5) timeline = "4-8 months with consistent output";
            else if (ratio <= 10) timeline = "8-14 months with consistent output";
            else if (ratio <= 25) timeline = "12-18 months with consistent output";
            else timeline = "18-24+ months — bigger gap, but absolutely possible";
        }

        document.getElementById('out-views-total').textContent = viewsNeeded.toLocaleString();
        document.getElementById('out-views-video').textContent = viewsPerVideoNeeded.toLocaleString();
        document.getElementById('out-current').textContent = '$' + monthlyEarnings.toFixed(2);
        document.getElementById('out-timeline').textContent = timeline;

        const gap = viewsPerVideoNeeded - viewsPerVideo;
        const verdictEl = document.getElementById('calc-verdict-text');
        const headlineEl = document.getElementById('calc-verdict-headline');
        if (viewsPerVideo === 0 || videosPerMonth === 0) {
            headlineEl.textContent = 'Fill in all fields to see your path.';
            verdictEl.textContent = 'Enter your current numbers above to see exactly where you are and what\'s required to replace your income.';
        } else if (gap <= 0) {
            headlineEl.textContent = '🎉 You\'ve already hit it. Time to quit.';
            verdictEl.textContent = 'Based on your current views per video and upload cadence, you are already generating enough AdSense to replace your target salary. Scaling further = pure upside.';
        } else {
            const multiplier = (viewsPerVideoNeeded / viewsPerVideo).toFixed(1);
            headlineEl.textContent = `You need a ${multiplier}x on your average views per video.`;
            verdictEl.textContent = `That's ${gap.toLocaleString()} more views per video than you're currently getting — hit that and you replace your salary on AdSense alone. The webinar on April 30 shows you the topic method that gets you there.`;
        }
    }

    [salaryInput, cpmInput, videosInput, viewsInput].forEach(input => {
        input.addEventListener('input', calculate);
    });

    calculate();
}

document.addEventListener('DOMContentLoaded', initCalculator);
