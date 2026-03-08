const quotes = [
  "Life isn’t about getting and having, it’s about giving and being. - Kevin Kruse",
  "Whatever the mind of man can conceive and believe, it can achieve. - Napoleon Hill",
  "Strive not to be a success, but rather to be of value. - Albert Einstein",
  "Two roads diverged in a wood, and I—I took the one less traveled by, And that has made all the difference. - Robert Frost",
  "I attribute my success to this: I never gave or took any excuse. - Florence Nightingale",
  "You miss 100% of the shots you don’t take. - Wayne Gretzky",
  "I’ve missed more than 9000 shots in my career. I’ve lost almost 300 games... And that is why I succeed. - Michael Jordan",
  "The most difficult thing is the decision to act, the rest is merely tenacity. - Amelia Earhart",
  "Every strike brings me closer to the next home run. - Babe Ruth",
  "Definiteness of purpose is the starting point of all achievement. - W. Clement Stone",
  "Life is what happens to you while you’re busy making other plans. - John Lennon",
  "We become what we think about. - Earl Nightingale",
  "Life is 10% what happens to me and 90% of how I react to it. - Charles Swindoll",
  "The most common way people give up their power is by thinking they don’t have any. - Alice Walker",
  "The mind is everything. What you think you become. - Buddha",
  "The best time to plant a tree was 20 years ago. The second best time is now. - Chinese Proverb",
  "An unexamined life is not worth living. - Socrates",
  "Eighty percent of success is showing up. - Woody Allen",
  "Your time is limited, so don’t waste it living someone else’s life. - Steve Jobs",
  "Winning isn’t everything, but wanting to win is. - Vince Lombardi",
  "I am not a product of my circumstances. I am a product of my decisions. - Stephen Covey",
  "Every child is an artist. The problem is how to remain an artist once he grows up. - Pablo Picasso",
  "You can never cross the ocean until you have the courage to lose sight of the shore. - Christopher Columbus",
  "Either you run the day, or the day runs you. - Jim Rohn",
  "Whether you think you can or you think you can’t, you’re right. - Henry Ford",
  "The best revenge is massive success. - Frank Sinatra",
  "Believe you can and you’re halfway there. - Theodore Roosevelt",
  "Everything you’ve ever wanted is on the other side of fear. - George Addair",
  "Start where you are. Use what you have. Do what you can. - Arthur Ashe",
  "Fall seven times and stand up eight. - Japanese Proverb",
  "Everything has beauty, but not everyone can see. - Confucius",
  "How wonderful it is that nobody need wait a single moment before starting to improve the world. - Anne Frank",
  "Happiness is not something readymade. It comes from your own actions. - Dalai Lama",
  "Dream big and dare to fail. - Norman Vaughan",
  "Our lives begin to end the day we become silent about things that matter. - Martin Luther King Jr.",
  "The only way to do great work is to love what you do. - Steve Jobs",
  "If you can dream it, you can achieve it. - Zig Ziglar",
];
 
const button = document.querySelector("button")
const quote=document.querySelector("h1")
button.addEventListener("click",()=>{
 const index=Math.floor(Math.random()*20) 
  quote.textContent=quotes[index]
})