from flask import Flask, render_template



app = Flask(__name__)

@app.route('/')
def dashboard():
    return render_template("dashboard.html")

@app.route('/invoice')
def invoice():
    return render_template("invoice.html")

@app.route('/history')
def history():
    return render_template("history.html")

@app.route('/view')
def view():
    return render_template("view.html")



if __name__ == '__main__':
    app.run(debug=True)