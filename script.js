// Opens the love note
function openNote(){
  document.querySelector('.envelope').style.display='none';
  document.getElementById('message').classList.remove('hidden');
}

// Hearts animation on finale page
if(document.querySelector('.hearts')){
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.background = ['#ff1493','#ff66b2','#ffb6c1','#ff69b4','#ff1493'][Math.floor(Math.random()*5)];
    document.querySelector('.hearts').appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }, 300);
}