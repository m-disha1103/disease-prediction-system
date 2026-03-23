document.addEventListener('DOMContentLoaded', () => {
    // Navigation Logic
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.view-section');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            sections.forEach(sec => {
                sec.classList.remove('active');
                if (sec.id === target) {
                    sec.classList.add('active');
                }
            });
        });
    });

    // Form Handling - Diabetes
    const diabetesForm = document.getElementById('diabetes-form');
    const diabetesResult = document.getElementById('diabetes-result');

    diabetesForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const btnText = btn.querySelector('.btn-text');
        const loader = btn.querySelector('.loader');

        // Show loading state
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');
        btn.disabled = true;

        const data = {
            pregnancies: parseFloat(document.getElementById('pregnancies').value),
            glucose: parseFloat(document.getElementById('glucose').value),
            bloodpressure: parseFloat(document.getElementById('bloodpressure').value),
            skinthickness: parseFloat(document.getElementById('skinthickness').value),
            insulin: parseFloat(document.getElementById('insulin').value),
            bmi: parseFloat(document.getElementById('bmi').value),
            dpf: parseFloat(document.getElementById('dpf').value),
            age: parseFloat(document.getElementById('age-diab').value)
        };

        try {
            const response = await fetch('http://localhost:8000/predict/diabetes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            
            if (response.ok) {
                showResult(diabetesResult, result);
            } else {
                showToast(result.detail || 'Error processing prediction', 'error');
            }
        } catch (error) {
            showToast('Network error connecting to the API', 'error');
            console.error(error);
        } finally {
            // Hide loading state
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
            btn.disabled = false;
        }
    });

    // Form Handling - Heart Disease
    const heartForm = document.getElementById('heart-form');
    const heartResult = document.getElementById('heart-result');

    heartForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        const btnText = btn.querySelector('.btn-text');
        const loader = btn.querySelector('.loader');

        // Show loading state
        btnText.classList.add('hidden');
        loader.classList.remove('hidden');
        btn.disabled = true;

        const data = {
            age: parseFloat(document.getElementById('age-heart').value),
            sex: parseFloat(document.getElementById('sex').value),
            chest_pain_type: parseFloat(document.getElementById('chest_pain_type').value),
            resting_bp: parseFloat(document.getElementById('resting_bp').value),
            cholesterol: parseFloat(document.getElementById('cholesterol').value),
            fasting_bs: parseFloat(document.getElementById('fasting_bs').value),
            resting_ecg: parseFloat(document.getElementById('resting_ecg').value),
            max_hr: parseFloat(document.getElementById('max_hr').value),
            exercise_angina: parseFloat(document.getElementById('exercise_angina').value),
            oldpeak: parseFloat(document.getElementById('oldpeak').value),
            st_slope: parseFloat(document.getElementById('st_slope').value)
        };

        try {
            const response = await fetch('http://localhost:8000/predict/heart', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await response.json();

            if (response.ok) {
                showResult(heartResult, result);
            } else {
                showToast(result.detail || 'Error processing prediction', 'error');
            }
        } catch (error) {
            showToast('Network error connecting to the API', 'error');
            console.error(error);
        } finally {
            // Hide loading state
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
            btn.disabled = false;
        }
    });

    // Form Handling - Period Tracker
    const periodForm = document.getElementById('period-form');
    const periodResult = document.getElementById('period-result');

    if(periodForm) {
        periodForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            const btnText = btn.querySelector('.btn-text');
            const loader = btn.querySelector('.loader');

            btnText.classList.add('hidden');
            loader.classList.remove('hidden');
            btn.disabled = true;

            const data = {
                last_period_date: document.getElementById('last_period_date').value,
                cycle_length: parseInt(document.getElementById('cycle_length').value),
                period_duration: parseInt(document.getElementById('period_duration').value)
            };

            try {
                const response = await fetch('http://localhost:8000/predict/period', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();

                if (response.ok) {
                    showPeriodResult(periodResult, result);
                } else {
                    showToast(result.detail || 'Error processing prediction', 'error');
                }
            } catch (error) {
                showToast('Network error connecting to the API', 'error');
                console.error(error);
            } finally {
                btnText.classList.remove('hidden');
                loader.classList.add('hidden');
                btn.disabled = false;
            }
        });
    }

    // Display functions
    function showResult(container, data) {
        container.classList.remove('hidden');
        container.innerHTML = `
            <h3 class="result-title">${data.result}</h3>
            <p class="result-confidence">AI Confidence Level: <strong>${data.confidence}%</strong></p>
        `;
        
        if (data.prediction === 1) {
            container.classList.add('danger');
        } else {
            container.classList.remove('danger');
        }
    }

    function showPeriodResult(container, data) {
        container.classList.remove('hidden');
        container.classList.remove('danger');
        container.style.borderColor = 'var(--accent-color)';
        container.style.backgroundColor = 'rgba(88, 166, 255, 0.1)';
        
        container.innerHTML = `
            <h3 class="result-title" style="color: var(--accent-color);">${data.result}</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px;">
                <div>
                    <p style="font-size: 13px; color: var(--text-secondary);">Next Period</p>
                    <p style="font-weight: 600;">${data.next_period_start} - ${data.next_period_end}</p>
                </div>
                <div>
                    <p style="font-size: 13px; color: var(--text-secondary);">Estimated Ovulation</p>
                    <p style="font-weight: 600;">${data.ovulation_date}</p>
                </div>
                <div style="grid-column: span 2;">
                    <p style="font-size: 13px; color: var(--text-secondary);">Fertile Window</p>
                    <p style="font-weight: 600;">${data.fertile_window}</p>
                </div>
            </div>
        `;
    }

    function showToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.style.borderColor = type === 'error' ? 'var(--danger-color)' : 'var(--accent-color)';
        toast.classList.remove('hidden');
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }
});
