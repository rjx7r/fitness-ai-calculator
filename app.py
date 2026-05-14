from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import json
import time
import os

app = Flask(__name__, static_folder=".")
CORS(app)

DATA_FILE = "data.json"


# =========================
# 📂 تحميل البيانات
# =========================
def load_data():
    if not os.path.exists(DATA_FILE):
        return {"visitors": 0, "online": 0, "last_visit": time.time()}

    with open(DATA_FILE, "r") as f:
        return json.load(f)


# =========================
# 💾 حفظ البيانات
# =========================
def save_data(data):
    with open(DATA_FILE, "w") as f:
        json.dump(data, f)


# =========================
# 🌐 الصفحة الرئيسية
# =========================
@app.route("/")
def home():
    return send_from_directory(".", "index.html")


# =========================
# 📁 ملفات (CSS / JS)
# =========================
@app.route("/<path:filename>")
def static_files(filename):
    return send_from_directory(".", filename)


# =========================
# 👀 زيارة الموقع
# =========================
@app.route("/visit")
def visit():
    data = load_data()

    data["visitors"] += 1
    data["last_visit"] = time.time()

    save_data(data)
    return jsonify(data)


# =========================
# 🟢 المستخدمين المتواجدين
# =========================
@app.route("/online")
def online():
    data = load_data()

    # إذا آخر نشاط أقل من 10 ثواني => online
    if time.time() - data["last_visit"] < 10:
        data["online"] = max(1, data["online"])
    else:
        data["online"] = 0

    save_data(data)
    return jsonify(data)


# =========================
# 🚀 تشغيل السيرفر (Render ready)
# =========================
if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)