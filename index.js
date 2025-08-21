var quotes = [
    "You only live once, but if you do it right, once is enough. ― Mae West",
    "Be the change that you wish to see in the world. ― Mahatma Gandhi",
    "If you tell the truth, you don't have to remember anything. ― Mark Twain",
    "A friend is someone who knows all about you and still loves you. ― Elbert Hubbard",
    "Live as if you were to die tomorrow. Learn as if you were to live forever. ― Mahatma Gandhi"
];

function newQuote() {
    var random = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerHTML = quotes[random];
}

