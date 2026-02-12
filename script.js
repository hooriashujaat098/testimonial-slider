const testimonials = [
  {
    name: "- Emily Watson",
    photoUrl:
      "https://images.unsplash.com/photo-1508341591423-4347099e1f19?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "I am extremely satisfied with the innovative technology and sleek design of the phones from samsung. The camera quality is exceptional and the performance is top-notch. I highly recommend samsung to anyone looking for a reliable and stylish phone.",
  },
  {
    name: "- Olivia Johnsons",
    photoUrl:
      "https://plus.unsplash.com/premium_photo-1670282393309-70fd7f8eb1ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2lybHxlbnwwfHwwfHx8MA%3D%3D",
    text: "I am extremely impressed with the innovative technology and sleek design of Samsung's latest phone. It delivers exceptional performance and reliability, making it a top choice for anyone in need of a reliable device.",
  },
  {
    name: "- Harry Potter",
    photoUrl:
      "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWVufGVufDB8fDB8fHww",
    text: "I am beyond impressed with the innovative features of the Samsung phone. The sleek design and advanced technology make it a top choice for modern users. I highly recommend Samsung for anyone looking for a reliable and cutting-edge device.",
  },
  {
    name: "- Liam",
    photoUrl:
      "https://images.unsplash.com/photo-1559893088-c0787ebfc084?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG1lbnxlbnwwfHwwfHx8MA%3D%3D",
    text: "I am extremely impressed with the innovative technology and sleek design of Samsung's latest phone. It exceeded all my expectations and has made my life so much easier. The camera quality is outstanding, and the performance is top-notch.",
  }
];

const imgEl = document.querySelector("img");
const textEl = document.querySelector(".text");
const usernameEl = document.querySelector(".username");

let index = 0;

updateTestimonial();

function updateTestimonial() {
  const { name, photoUrl, text } = testimonials[index];
  imgEl.src = photoUrl;
  textEl.innerText = text;
  usernameEl.innerText = name;
  index++;
  if(index===testimonials.length){
    index=0
  }
  setTimeout(() => {
    updateTestimonial();
  }, 4000);
}

