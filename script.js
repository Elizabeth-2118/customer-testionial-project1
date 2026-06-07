const testimonials = [
  {
    name: "Elizabeth Chigora",
    message: "This platform didn't meet my requirements to a personal level.I won't recommend it to others",
    rating: "★",
    image: "C:\\Users\\HP\\OneDrive\\Desktop\\lizz.jpeg"
  },
  {
    name: "Tinashe Chigovanyika",
    message: "Excellent service and outstanding support. I would definitely recommend it to others.",
    rating: "★★★★★",
    image: "C:\\Users\\HP\\OneDrive\\Desktop\\tinashe.jpeg"
  },
  {
    name: "Tanatswa Gwizo",
    message: "A wonderful experience. The quality and attention to detail were truly impressive.",
    rating: "★★★★☆",
    image: "C:\\Users\\HP\\OneDrive\\Desktop\\tanatswa.jpeg"
  }
];

let index = 0;

function showTestimonial() {
  document.getElementById("name").innerText = testimonials[index].name;
  document.getElementById("message").innerText = testimonials[index].message;
  document.getElementById("rating").innerText = testimonials[index].rating;
  document.getElementById("image").src = testimonials[index].image;
}

function nextTestimonial() {
  index++;
  if (index >= testimonials.length) index = 0;
  showTestimonial();
}

function prevTestimonial() {
  index--;
  if (index < 0) index = testimonials.length - 1;
  showTestimonial();
}

// Show first testimonial on load
showTestimonial();
