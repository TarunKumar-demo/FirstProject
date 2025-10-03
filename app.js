// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({behavior: 'smooth'});
  });
});


// Typing effect for header title
const headerTitle = document.querySelector('header h1');
const fullText = "Hi, I'm G V Tarun Kumar";
let index = 0;

function typeWriter() {
  if(index < fullText.length){
    headerTitle.textContent += fullText.charAt(index);
    index++;
    setTimeout(typeWriter, 120);
  }
}
headerTitle.textContent = '';
typeWriter();

// Fade-in on scroll for sections
const sections = document.querySelectorAll('.section');
const fadeInOptions = {
  threshold: 0.1
};
const fadeInOnScroll = new IntersectionObserver((entries, fadeInOnScroll) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('fade-in');
      fadeInOnScroll.unobserve(entry.target);
    }
  });
}, fadeInOptions);

sections.forEach(section => {
  section.classList.add('fade-section'); // initial hidden state
  fadeInOnScroll.observe(section);
});

// Hover effect for project cards (scale and shadow handled with CSS but JS toggles class)
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.classList.add('hovered');
  });
  card.addEventListener('mouseleave', () => {
    card.classList.remove('hovered');
  });
});

// Active nav link highlighting on scroll
const navLinks = document.querySelectorAll('nav ul li a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if(window.scrollY >= sectionTop){
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if(link.getAttribute('href') === '#' + current){
      link.classList.add('active');
    }
  });
});
