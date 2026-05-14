const API = "http://127.0.0.1:5000";

// 👀 تسجيل زيارة
fetch(API + "/visit")
.then(r => r.json())
.then(data => {
    document.getElementById("visitors").innerText = data.visitors;
});

// 🟢 online
function updateOnline() {
    fetch(API + "/online")
    .then(r => r.json())
    .then(data => {
        document.getElementById("online").innerText = data.online;
    });
}

setInterval(updateOnline, 5000);
updateOnline();

// 🧮 الحسابات
document.getElementById("type").addEventListener("change", function () {
    document.getElementById("reps").style.display =
        (this.value === "1rm") ? "block" : "none";
});

function calculate() {

    let type = document.getElementById("type").value;

    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;
    let age = document.getElementById("age").value;
    let reps = document.getElementById("reps").value;
    let activity = document.getElementById("activity").value;

    let resultBox = document.getElementById("result");

    if (weight === "" || height === "" || age === "") {
        resultBox.innerHTML = "❌ الرجاء إدخال البيانات";
        return;
    }

    weight = parseFloat(weight);
    height = parseFloat(height);
    age = parseFloat(age);
    activity = parseFloat(activity);

    let result = "";

    if (type === "tdee") {
        let bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        result = `🔥 السعرات: ${(bmr * activity).toFixed(0)} kcal`;
    }

    else if (type === "macros") {
        result = `🍗 بروتين ${(weight*2.2).toFixed(0)}g`;
    }

    else if (type === "bmi") {
        result = `⚖️ BMI ${(weight / ((height/100)**2)).toFixed(2)}`;
    }

    else if (type === "1rm") {
        if (reps === "") return resultBox.innerHTML = "❌ أدخل التكرارات";
        result = `🏋️ 1RM ${(weight * (1 + reps/30)).toFixed(0)} kg`;
    }

    else if (type === "water") {
        result = `💧 ${(weight*35/1000).toFixed(2)} لتر يومياً`;
    }

    else if (type === "ai") {
        let bmi = weight / ((height/100)**2);

        if (bmi < 18.5) result = "🤖 نحيف: زد السعرات";
        else if (bmi < 25) result = "🤖 ممتاز: استمر";
        else result = "🤖 تنشيف مطلوب";
    }

    resultBox.innerHTML = result;
}