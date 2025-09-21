document.addEventListener('DOMContentLoaded', () => {

    // Açılış Animasyonu İşlemleri
    const splashScreen = document.createElement('div');
    splashScreen.className = 'splash-screen-dynamic';
    document.body.appendChild(splashScreen);

    setTimeout(() => {
        splashScreen.classList.add('fade-out');
    }, 1500);

    setTimeout(() => {
        document.body.removeChild(splashScreen);
    }, 2500);
    
    // Ziyaretçi sayacı
    const visitorCountElement = document.getElementById('visitor-count');
    fetch('counter.php')
        .then(response => response.json())
        .then(data => {
            if (visitorCountElement) {
                visitorCountElement.textContent = data.count;
            }
        })
        .catch(error => console.error('Ziyaretçi sayacı hatası:', error));

    // Form gönderimi
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const form = e.target;
            const name = form.querySelector('#contact-name').value;
            const email = form.querySelector('#contact-email').value;
            const message = form.querySelector('#contact-message').value;

            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('message', message);

            fetch('submit_form.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
                if (data.success) {
                    form.reset();
                }
            })
            .catch(error => {
                console.error('Form gönderilirken bir hata oluştu:', error);
                alert('Form gönderilirken bir hata oluştu.');
            });
        });
    }

    // Sekme yönetimi
    window.openTab = function(tabName) {
        var tabContent = document.getElementsByClassName("tab-content");
        for (var i = 0; i < tabContent.length; i++) {
            tabContent[i].style.display = "none";
        }

        var tabButtons = document.querySelectorAll(".tab-menu button");
        tabButtons.forEach(button => {
            button.classList.remove("active");
        });
        
        document.getElementById(tabName).style.display = "block";
        document.querySelector(`.tab-menu button[onclick="openTab('${tabName}')"]`).classList.add("active");
    }

    // Quiz fonksiyonları
    window.submitQuiz = function(quizId) {
        const form = document.getElementById(quizId + '-form');
        const resultBox = document.getElementById(quizId + '-result');
        let correctCount = 0;
        
        const onTestAnswers = { q1: 'evet', q2: 'evet', q3: 'evet', q4: 'evet', q5: 'evet' };
        const sonTestAnswers = { q1: 'a', q2: 'c', q3: 'a' };
        
        let answers = (quizId === 'on-test') ? onTestAnswers : sonTestAnswers;
        
        for (const key in answers) {
            const selectedValue = form.querySelector(`input[name="${key}"]:checked`)?.value;
            if (selectedValue && selectedValue === answers[key]) {
                correctCount++;
            }
        }
        
        resultBox.style.display = 'block';
        if (quizId === 'on-test') {
            resultBox.innerHTML = `<h3>Test Sonucu</h3><p>Toplam 5 sorudan ${correctCount} tanesini doğru cevapladın. Güvenlik seviyen: **${calculateLevel(correctCount)}**</p>`;
        } else {
            resultBox.innerHTML = `<h3>Test Sonucu</h3><p>Tebrikler! 3 sorudan ${correctCount} tanesini doğru cevapladın. **Sen artık bir dijital güvenlik uzmanısın!**</p>`;
        }
    }

    window.calculateLevel = function(score) {
        if (score >= 4) {
            return "Yüksek";
        } else if (score >= 2) {
            return "Orta";
        } else {
            return "Düşük";
        }
    }

    // Matrix Efekti
    const canvas = document.getElementById('matrix-bg');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const matrixChars = "01";
        const columns = canvas.width / 10;
        const drops = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        function drawMatrix() {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#ffffff4d';
            ctx.font = '10px monospace';
            for (let i = 0; i < drops.length; i++) {
                const text = matrixChars.charAt(Math.floor(Math.random() * matrixChars.length));
                ctx.fillText(text, i * 10, drops[i] * 10);
                if (drops[i] * 10 > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        setInterval(drawMatrix, 33);
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // Sayfa yüklendiğinde varsayılan sekmeyi aç
    const defaultOpenButton = document.getElementById('defaultOpen');
    if (defaultOpenButton) {
        defaultOpenButton.click();
    }
});