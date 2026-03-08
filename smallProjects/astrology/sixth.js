const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];
//  size 31
const compliments = [
  "You have a beautiful mind.",
  "Your smile brightens the day.",
  "You are stronger than you think.",
  "You bring positivity wherever you go.",
  "You have amazing creativity.",
  "You inspire people around you.",
  "You have a kind heart.",
  "You make the world a better place.",
  "You are full of great ideas.",
  "You handle challenges with grace.",
  "You have a wonderful personality.",
  "Your energy is contagious.",
  "You are capable of great things.",
  "You have a natural charm.",
  "You make people feel comfortable.",
  "You are incredibly thoughtful.",
  "You shine in your own unique way.",
  "You have great potential.",
  "You spread happiness around you.",
  "You are a great listener.",
  "You make ordinary moments special.",
  "You have a brilliant perspective.",
  "You are truly one of a kind.",
  "You bring warmth to every room.",
  "You have a strong and brave spirit.",
  "You are growing into an amazing person.",
  "You light up the lives of others.",
  "You have a powerful presence.",
  "You are doing better than you realize.",
  "You are full of possibilities.",
  "You are absolutely wonderful.",
];
// size 20
const victimCardCompliments = [
  "People often misunderstand you, but your intentions are pure.",
  "You give so much to others even when you get little in return.",
  "Your kindness is often taken for granted.",
  "You carry more emotional weight than most people realize.",
  "You always try to do the right thing, even when others don’t.",
  "Your heart is bigger than the world around you.",
  "You keep going even when life is unfair to you.",
  "You forgive people even when they hurt you deeply.",
  "You feel things more deeply than most people.",
  "You often put others first, even when it costs you.",
  "You stay strong even when no one notices your struggles.",
  "You deserve more appreciation than you receive.",
  "You remain kind even after being treated badly.",
  "You have endured more than people know.",
  "You are stronger than the challenges life throws at you.",
  "You keep believing in people even after disappointment.",
  "You give love freely even when you feel unseen.",
  "You carry silent strength that many people admire.",
  "You keep moving forward despite the hardships.",
  "You have a resilient soul that refuses to break.",
];
//  size 30
const recommendations = [
  "Take some time today to focus on yourself.",
  "Trust your instincts when making decisions.",
  "Stay patient; good things are coming your way.",
  "Try something new and exciting today.",
  "Spend time with people who make you happy.",
  "Listen carefully to your inner voice.",
  "Take a break and recharge your energy.",
  "Focus on your goals and keep moving forward.",
  "Let go of things you cannot control.",
  "Be open to unexpected opportunities.",
  "Practice gratitude for the small things in life.",
  "Stay calm and avoid unnecessary conflicts.",
  "Believe in your abilities and take action.",
  "Take a moment to reflect on your progress.",
  "Share your ideas confidently with others.",
  "Be kind to yourself and others today.",
  "Follow your curiosity and explore new paths.",
  "Stay positive even when things feel difficult.",
  "Use your creativity to solve problems.",
  "Spend some quiet time thinking about your future.",
  "Try to learn something new today.",
  "Keep your mind open to different perspectives.",
  "Balance your work and relaxation.",
  "Make time for the people who matter most.",
  "Trust that everything will fall into place.",
  "Take small steps toward your dreams.",
  "Focus on what truly makes you happy.",
  "Stay determined and don’t give up easily.",
  "Express your feelings honestly.",
  "Embrace change as an opportunity to grow.",
];
// size 20
const predictions = [
  "A surprising opportunity may come your way soon.",
  "Today is a good day to trust your instincts.",
  "You may reconnect with someone from your past.",
  "A small change today could lead to big results.",
  "Good news may arrive sooner than expected.",
  "An important decision will soon become clear.",
  "Someone close to you may need your support.",
  "A creative idea could bring you success.",
  "You may discover a hidden talent within yourself.",
  "Patience will bring rewards in the near future.",
  "A pleasant surprise could brighten your day.",
  "You may find clarity in something that confused you.",
  "A new friendship may begin unexpectedly.",
  "Your hard work will soon start showing results.",
  "A positive shift in your mood is coming.",
  "You might receive appreciation for your efforts.",
  "Something you lost hope in may work out.",
  "A calm approach will solve a problem today.",
  "You may feel motivated to start something new.",
  "The universe may guide you toward a better path.",
];

const form = document.querySelector('form')
form.addEventListener("submit",(e)=>{
  e.preventDefault()

  const username = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const day = parseInt(document.getElementById("day").value);
  const month = parseInt(document.getElementById("month").value);
  const year = parseInt(document.getElementById("year").value);

  // const result = document.querySelector(".result");

  const text = `Have a Greate Day ${username} ${surname} Your Zodiac sign is ${
    zodiacSigns[month - 1]
  },
  ${compliments[day - 1]},
  ${victimCardCompliments[(day * month) % 31]},
  ${recommendations[year % 30]},
  ${predictions[(day * month * year) % 20]}`;

  // result.textContent = text;
  const result = document.querySelector(".result")
  result.style="background-color:black"
  result.textContent = text;


})