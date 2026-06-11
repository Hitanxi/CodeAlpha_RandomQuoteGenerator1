const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Stay close to anything that makes you glad you are alive.",
    author: "Hafez"
  },
  {
    text: "No act of kindness, no matter how small, is ever wasted.",
    author: "Aesop"
  },
  {
    text: "What we think, we become.",
    author: "Buddha"
  },
  {
    text: "The best way out is always through.",
    author: "Robert Frost"
  }
];

const quoteText = document.querySelector("#quoteText");
const quoteAuthor = document.querySelector("#quoteAuthor");
const newQuoteButton = document.querySelector("#newQuoteButton");
let previousIndex = -1;

function getRandomIndex() {
  if (quotes.length === 1) return 0;

  let index = Math.floor(Math.random() * quotes.length);
  while (index === previousIndex) {
    index = Math.floor(Math.random() * quotes.length);
  }
  return index;
}

function showRandomQuote() {
  const index = getRandomIndex();
  const quote = quotes[index];
  quoteText.textContent = `"${quote.text}"`;
  quoteAuthor.textContent = `- ${quote.author}`;
  previousIndex = index;
}

newQuoteButton.addEventListener("click", showRandomQuote);
showRandomQuote();