const playList = [
  { author: "LED ZEPPELIN", song: "STAIRWAY TO HEAVEN" },
  { author: "QUEEN", song: "BOHEMIAN RHAPSODY" },
  { author: "LYNYRD SKYNYRD", song: "FREE BIRD" },
  { author: "DEEP PURPLE", song: "SMOKE ON THE WATER" },
  { author: "JIMI HENDRIX", song: "ALL ALONG THE WATCHTOWER" },
  { author: "AC/DC", song: "BACK IN BLACK" },
  { author: "QUEEN", song: "WE WILL ROCK YOU" },
  { author: "METALLICA", song: "ENTER SANDMAN" },
];

const ol = document.getElementById("playlist");

playList.forEach((item) => {
  const li = document.createElement("li");
  const author = document.createElement("span");
  author.className = "author";
  author.textContent = item.author;
  const song = document.createElement("span");
  song.className = "song";
  song.textContent = item.song;
  li.appendChild(author);
  li.appendChild(song);
  ol.appendChild(li);
});
