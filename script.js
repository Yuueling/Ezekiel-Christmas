const gifts = [
  {title:"One thing I love about you",text:"I love the person you are Ezekiel!! <3 Your thoughtfulness, your humour, the way you make me feel comfortable and happy just being myself everything you do means so much to me babyy I hope you never feel like you have to be anyone other than yourself my loveee you're so perfect"},
  {title:"A memory I'll keep",text:"Some of my favourite memories with you aren't even like grand and amazing but like they're the little conversations we have and the random times you make me laugh over something dummmmb and the stupid robllox games we play together. I'm grateful for every one of them."},
  {title:"A reminder for you baby",text:"I hope you know how appreciated you are my love!! I see the effort you always make and I hope you give yourself credit for all the things you do baby youre so amazing baby! :)"},
  {title:"My wish for us",text:"I hope the year ahead maybe in summer I can come to California orrrr you can some to Spain HOPEFULLY !! Even if we dont I hope our silly jokes, and love for eachother still remains and we're stilll strong and and and the best couple in the world!!"},
  {title:"Merry Christmas, my handsome boy",text:"Merry Christmas!!! Ezekiel <3 Thank you for being part of my life and making it sooo much better baby I hope today reminds you how special you are to me you're the best boyfriend ever! I know we agreed on no gifts buuut I just had to baby♡"}
];
const modal=document.getElementById("modal"),title=document.getElementById("messageTitle"),body=document.getElementById("messageText");
let current=0;
function openGift(i){current=i;title.textContent=gifts[i].title;body.textContent=gifts[i].text;document.getElementById("messageNumber").textContent=`A LITTLE NOTE · ${i+1} OF ${gifts.length}`;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.getElementById("closeModal").focus()}
function closeGift(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
document.querySelectorAll(".hotspot").forEach(b=>b.addEventListener("click",()=>openGift(Number(b.dataset.gift))));
document.getElementById("closeModal").addEventListener("click",closeGift);
modal.addEventListener("click",e=>{if(e.target===modal)closeGift()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeGift()});
document.getElementById("nextGift").addEventListener("click",()=>openGift((current+1)%gifts.length));

const music = new Audio("Justin Bieber Mistletoe Official Music Video.mp3");
music.loop = true;
music.volume = 0.4;

document.getElementById("musicButton").addEventListener("click", async () => {
  const label = document.getElementById("musicLabel");

  if (music.paused) {
    await music.play();
    label.textContent = "Pause Christmas music";
  } else {
    music.pause();
    label.textContent = "Play Christmas music";
  }
});
