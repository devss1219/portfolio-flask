import os
from flask import Flask, render_template, request, redirect, url_for
from pymongo import MongoClient

app = Flask(__name__, static_folder='static')

# ✅ MongoDB Connection (Environment Variable se)
MONGO_URI = os.environ.get("MONGO_URI")

client = MongoClient(MONGO_URI)
col = client['secb']['testimonials']

# --- MAIN HOME PAGE ---
@app.route('/')
def home():
    return render_template(
        'index.html',
        testimonials=col.find().sort('_id', -1),
        name="Shobhit Saxena",
        cname="Lion Blood"
    )

# --- PROJECT ROUTES ---

@app.route('/web-projects')
def web_projects():
    return render_template('web-projects.html')

@app.route('/ml-projects')
def ml_projects():
    return render_template('ml_projects.html')

@app.route('/java-projects')
def java_projects():
    return render_template('java_python.html')

# --- REVIEW ADD ROUTE ---
@app.route('/add_review', methods=['POST'])
def add_review():
    data = request.form.to_dict()

    if 'rating' in data:
        try:
            data['rating'] = int(data['rating'])
        except:
            data['rating'] = 0

    col.insert_one(data)
    return redirect(url_for('home'))

# --- APP RUN ---
if __name__ == '__main__':
    app.run()
