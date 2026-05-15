let image1 = document.getElementById('stars');
let image2 = document.getElementById('moon');
let image3 = document.getElementById('mountains3');
let image4 = document.getElementById('mountains4');
let image5 = document.getElementById('river');
let image6 = document.getElementById('boat6');
let nouvil = document.querySelector('.nouvil');
window.onscroll = function () {
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value * 4 + 'px';
    mountains3.style.top = value * 1.5 + 'px'
    mountains4.style.top = value * 1.2 + 'px'
    river.style.top = value + 'px'
    boat6.style.top = value + 'px'
    boat6.style.left = value * 3 + 'px'
    nouvil.style.fontSize = value + 'px';
    if (scrollY >= 100) {
        nouvil.style.fontSize = 100 + 'px';
        nouvil.style.position = 'fixed';
        if (scrollY >= 400) {
            nouvil.style.display = 'none';
        } else {
            nouvil.style.display = 'block';
        }
        if (scrollY >= 200) {
            document.querySelector('.main').style.background = 'linear-gradient(#376281,#10001f)';
        } else {
            document.querySelector('.main').style.background = 'linear-gradient(#200016,#10001f)';
        }
    }
}


// منصة أسئلة 3 ثانوي 
const okBtn = document.getElementById('ok-btn');
const editBtn = document.getElementById('edit-btn');

// دالة لتحريك الزر لمكان عشوائي
function escape(element) {
    // حساب أبعاد النافذة
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // توليد أماكن عشوائية مع مراعاة حجم الزر
    const randomX = Math.floor(Math.random() * (windowWidth - 100));
    const randomY = Math.floor(Math.random() * (windowHeight - 50));

    // نقل الزر إلى جسم الصفحة (body) حتى لا يتقيد بالحاوية
    element.style.position = 'fixed';
    element.style.left = randomX + 'px';
    element.style.top = randomY + 'px';
    element.style.zIndex = '9999';
}

// 1. هروب الزرار عند اقتراب الماوس (PC)
okBtn.addEventListener('mouseover', () => {
    escape(okBtn);
});

// 2. هروب الزرار عند محاولة اللمس (Mobile)
okBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // منع الضغط الحقيقي
    escape(okBtn);
});

// ميزة "تعديل الإجابة" - تعيد الزر لمكانه الأصلي أو تمسح الاختيار
editBtn.addEventListener('click', () => {
    const options = document.querySelectorAll('input[name="quiz"]');
    options.forEach(opt => opt.checked = false);

    // إعادة الزر لمكانه الأساسي
    okBtn.style.position = 'relative';
    okBtn.style.left = '0';
    okBtn.style.top = '0';
    alert("تم مسح الإجابة، والزر رجع مكانه.. حاول تضغط عليه لو عرفت!");
});

// مثال لسؤال بسيط
document.getElementById('question').innerText = "ما هي عاصمة مصر؟";