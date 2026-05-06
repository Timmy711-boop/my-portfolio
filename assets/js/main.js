/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () => {
	const scrollUp = document.getElementById('scroll-up')
	this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						: scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
    // reset: true 
})

sr.reveal(`.home__data, .about__img-wrapper, .skills__content, .services__card, .projects__card, .contact__container`)
sr.reveal(`.home__img-wrapper, .about__data`, {delay: 500, origin: 'bottom'})

/*=============== EMAIL JS (Contact Form) ===============*/
const contactForm = document.querySelector('.contact__form'),
      contactInputs = document.querySelectorAll('.contact__input')

const sendEmail = (e) => {
    e.preventDefault();

    // เปลี่ยน YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_PUBLIC_KEY ด้วยค่าของคุณจาก emailjs.com
    emailjs.sendForm('service_xbh0nd4', 'template_67vsmdn', contactForm, 'wUpRWcWFV_USOEI06')
        .then(() => {
            alert('ส่งข้อความสำเร็จแล้ว! ขอบคุณที่ติดต่อมาครับ');
            contactInputs.forEach(input => input.value = '');
        }, (error) => {
            alert('เกิดข้อผิดพลาด: โปรดตรวจสอบการตั้งค่า EmailJS ของคุณ');
            console.log(error);
        })
}

if(contactForm){
    contactForm.addEventListener('submit', sendEmail);
}