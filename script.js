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

// Original gentle bell-like melody. Browsers require the visitor to press play first.
let audio=null,timer=null,playing=false,index=0;
const notes=[659.25,783.99,880,783.99,659.25,587.33,523.25,587.33,659.25,783.99,659.25,587.33];
function note(freq){const osc=audio.createOscillator(),gain=audio.createGain();osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,audio.currentTime);gain.gain.exponentialRampToValueAtTime(.065,audio.currentTime+.025);gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.42);osc.connect(gain);gain.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.45)}
document.getElementById("musicButton").addEventListener("click",async()=>{if(!audio)audio=new(window.AudioContext||window.webkitAudioContext)();if(audio.state==="suspended")await audio.resume();playing=!playing;const label=document.getElementById("musicLabel");if(playing){const play=()=>{if(playing){note(notes[index++%notes.length])}};play();timer=setInterval(play,480);label.textContent="Pause the Christmas tune"}else{clearInterval(timer);label.textContent="Play a little Christmas tune"}});
