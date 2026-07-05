from flask import Flask
from flask import render_template
from flask import request
from flask import jsonify

from utils.gemini import get_response
from utils.history import add_message
from utils.history import load_history

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    user_message = data["message"]

    add_message("user", user_message)

    answer = get_response(user_message)

    add_message("assistant", answer)

    return jsonify({
        "response": answer
    })


@app.route("/history")
def history():

    return jsonify(load_history())


if __name__ == "__main__":
    app.run(debug=True)