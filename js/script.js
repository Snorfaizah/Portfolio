// script.js - simple validation + display of submitted contact form
function init() {
  fadeInOutAnimation()
  skillBarsAnimation()
  const form = document.getElementById('contactForm');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = form.elements['name'].value.trim();
    const email = form.elements['email'].value.trim();
    const message = form.elements['message'].value.trim() || "-";
    const interest = Array.from(form.querySelectorAll('input[name="interest"]:checked')).map(el => el.value).join(', ') || "-";
    const industry = form.elements['industry'].value.trim() || "-";
    const company = form.elements['company'].value.trim();
    const phone = form.elements['phone'].value.trim();
    const subject = form.elements['subject'].value.trim() || "-";
    if(!name || !email || !message){
      alert('Please fill in Name, Email and Message before submitting.');
      return;
    }
    // basic email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
      alert('Please enter a valid email address.');
      return;
    }
    const out = document.getElementById('formOutput');
    out.innerHTML = `
      <div class="card for-display-sect fede-in">
        <div class="confirmation-header">
          <span class="checkmark">✓</span>
          <h3 class="section-title" style="text-decoration: underline;">Submission Received</h3>
        </div>
        <p class="thankyou-text"> Thank you for reaching out! Here's a summary of your submission:</p>
        <div class="submitted-info">
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Phone Number:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Organisation:</strong> ${escapeHtml(company)}</p>
          <p><strong>Industry Field:</strong> ${escapeHtml(industry)}</p>
          <p><strong>Interest Area:</strong> ${escapeHtml(interest)}</p>
          <p><strong>Preferred Contact Method:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Message:</strong><br> ${escapeHtml(message).replace(/\n/g,'<br/>')}</p>
        </div>
      </div>
    `;
    form.reset();
  });
}
function escapeHtml(text){
  var map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"':'&quot;', "'":"&#039;" };
  return text.replace(/[&<>"']/g, function(m){ return map[m]; });
}

function fadeInOutAnimation(){
  const selectedAll = document.querySelectorAll(".hidden-animation")
  const addingVisible = new IntersectionObserver((elements)=>{
      elements.forEach((e)=>{
        if (e.isIntersecting) e.target.classList.add('fade-out-animation')
        else e.target.classList.remove('fade-out-animation')
      })
  }, {threshold: 0.5});
  selectedAll.forEach((e)=> addingVisible.observe(e))
}
function skillBarsAnimation(){
  const allBars = document.querySelectorAll('.skill-bar i');
  const skillBars = new IntersectionObserver(elements=>{
    elements.forEach(el =>{
      if (el.isIntersecting){
      const targetBarWidth = el.target.getAttribute('data-width').replace('%','');
      const percentageText = el.target.parentElement.querySelector('.percent-text');

      let current = 0;
      const target = parseInt(targetBarWidth,10);
      const duration=1500;
      const increment = target / (duration/30);

      console.log("bar width: ", targetBarWidth)
      console.log(el)
      el.target.style.width = targetBarWidth + '%';
      const counter = setInterval(() =>{
        current += increment;
        if(current >= target){
          current = target;
          clearInterval(counter);
        }
        percentageText.textContent = Math.floor(current) + '%';

      }, 30);
      skillBars.unobserve(el.target)    
    }
    })
    
  }, {threshold:0.5});

  allBars.forEach(bar =>{

   
    skillBars.observe(bar)

  })
}
window.addEventListener('DOMContentLoaded', init);
