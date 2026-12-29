document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")
  const navLinks = document.querySelectorAll(".nav-link")

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active")
    navMenu.classList.toggle("active")
  })
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active")
      navMenu.classList.remove("active")
    })
  })
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    })
  })
  window.addEventListener("scroll", () => {
    const header = document.querySelector(".header")
    if (window.scrollY > 100) {
      header.style.background = "rgba(26, 26, 26, 0.98)"
    } else {
      header.style.background = "rgba(26, 26, 26, 0.95)"
    }
  })
  const contactForm = document.getElementById("contactForm")

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const formData = new FormData(contactForm)
    const name = formData.get("name")
    const email = formData.get("email")
    const phone = formData.get("phone")
    const interest = formData.get("interest")
    const message = formData.get("message")
    const whatsappMessage = `Olá! Meu nome é ${name}.

📧 Email: ${email}
📱 Telefone: ${phone || "Não informado"}
🥋 Modalidade de Interesse: ${interest}

💬 Mensagem: ${message}

Gostaria de saber mais sobre as aulas na Arena Fight!`

    const whatsappLink = `https://wa.me/5519989971040?text=${encodeURIComponent(whatsappMessage)}`
    window.open(whatsappLink, "_blank")
    showNotification("Redirecionando para o WhatsApp...", "success")
    contactForm.reset()
  })

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const elements = entry.target.querySelectorAll(".professor-card, .class-card")
        elements.forEach((el, index) => {
          setTimeout(() => {
            el.style.opacity = "1"
            el.style.transform = "translateY(0) scale(1)"
          }, index * 100)
        })
        if (!elements.length) {
          entry.target.style.opacity = "1"
          entry.target.style.transform = "translateY(0)"
        }
      }
    })
  }, observerOptions)

  const animateElements = document.querySelectorAll(".professors, .classes, .about-text, .location-info")
  animateElements.forEach((el) => {
    const children = el.querySelectorAll(".professor-card, .class-card")
    if (children.length) {
      children.forEach((child) => {
        child.style.opacity = "0"
        child.style.transform = "translateY(50px) scale(0.9)"
        child.style.transition =
          "opacity 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275), transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
      })
    } else {
      el.style.opacity = "0"
      el.style.transform = "translateY(30px)"
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    }
    staggerObserver.observe(el)
  })
  const professorCards = document.querySelectorAll(".professor-card")
  professorCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-20px) scale(1.03) rotateX(5deg)"
      this.style.boxShadow = "0 30px 60px rgba(255, 0, 0, 0.4)"
      this.classList.add("shimmer-active")
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1) rotateX(0deg)"
      this.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.3)"
      this.classList.remove("shimmer-active")
    })
    card.addEventListener("mousemove", function (e) {
      const rect = this.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = (y - centerY) / 8
      const rotateY = (centerX - x) / 8

      this.style.transform = `translateY(-20px) scale(1.03) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    })
  })
  const classCards = document.querySelectorAll(".class-card")
  classCards.forEach((card, index) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-15px) scale(1.03) rotateX(5deg)"
      this.style.boxShadow = "0 25px 50px rgba(255, 0, 0, 0.5)"
      classCards.forEach((otherCard, otherIndex) => {
        const distance = Math.abs(index - otherIndex)
        if (distance <= 2 && distance > 0) {
          const delay = distance * 50
          const intensity = 1 - distance * 0.3

          setTimeout(() => {
            otherCard.style.transform = `translateY(-${5 * intensity}px) scale(${1 + 0.01 * intensity}) rotateX(${2 * intensity}deg)`
            otherCard.style.boxShadow = `0 ${10 * intensity}px ${20 * intensity}px rgba(255, 0, 0, ${0.2 * intensity})`
          }, delay)
        }
      })
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1) rotateX(0deg)"
      this.style.boxShadow = "0 10px 30px rgba(255, 0, 0, 0.2)"
      classCards.forEach((otherCard, otherIndex) => {
        const distance = Math.abs(index - otherIndex)
        if (distance <= 2 && distance > 0) {
          const delay = distance * 30

          setTimeout(() => {
            otherCard.style.transform = "translateY(0) scale(1) rotateX(0deg)"
            otherCard.style.boxShadow = "0 10px 30px rgba(255, 0, 0, 0.2)"
          }, delay)
        }
      })
    })
  })
  let ticking = false
  function updateParallax() {
    const scrolled = window.pageYOffset
    const floatingElements = document.querySelectorAll(".floating-element")
    const heroTitle = document.querySelector(".hero-title")
    const sectionTitles = document.querySelectorAll(".section-title")
    floatingElements.forEach((element, index) => {
      const speed = 0.03 + index * 0.02
      const rotation = scrolled * (0.05 + index * 0.02)
      const scale = 1 + Math.sin(scrolled * 0.01 + index) * 0.1

      element.style.transform = `translateY(${scrolled * speed}px) rotate(${rotation}deg) scale(${scale})`
    })
    if (heroTitle) {
      heroTitle.style.transform = `translateY(${scrolled * 0.1}px) scale(${1 + scrolled * 0.0001})`
    }
    sectionTitles.forEach((title, index) => {
      const titleTop = title.getBoundingClientRect().top
      if (titleTop < window.innerHeight && titleTop > -100) {
        const movement = (window.innerHeight - titleTop) * 0.02
        title.style.transform = `translateY(${movement}px)`
      }
    })

    ticking = false
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax)
      ticking = true
    }
  })
  const allButtons = document.querySelectorAll(".btn, .social-btn")
  allButtons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transform = this.classList.contains("btn-primary")
        ? "translateY(-4px) scale(1.05) rotateX(10deg)"
        : "translateY(-3px) scale(1.05) rotateX(5deg)"
    })

    button.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1) rotateX(0deg)"
    })

    button.addEventListener("click", function (e) {
      const ripple = document.createElement("span")
      const rect = this.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) * 1.5
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, transparent 70%);
        border-radius: 50%;
        transform: scale(0);
        animation: enhanced-ripple 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        pointer-events: none;
        z-index: 10;
      `

      this.style.position = "relative"
      this.style.overflow = "hidden"
      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 800)
    })
  })
  const formInputs = document.querySelectorAll(".contact-form input, .contact-form select, .contact-form textarea")
  formInputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.style.borderColor = "#ff0000"
      this.style.boxShadow = "0 0 0 4px rgba(255, 0, 0, 0.2)"
      this.style.transform = "scale(1.02) translateY(-2px)"
      this.style.background = "#333"
    })

    input.addEventListener("blur", function () {
      if (this.value === "") {
        this.style.borderColor = "#444"
        this.style.boxShadow = "none"
        this.style.background = "#2d2d2d"
      }
      this.style.transform = "scale(1) translateY(0)"
    })

    input.addEventListener("input", function () {
      this.style.animation = "input-pulse-enhanced 0.4s ease"
    })
  })
  const loadingOverlay = document.querySelector(".loading-overlay")
  window.addEventListener("load", () => {
    setTimeout(() => {
      loadingOverlay.style.opacity = "0"
      loadingOverlay.style.transform = "scale(1.1)"

      setTimeout(() => {
        loadingOverlay.style.display = "none"
        document.body.classList.add("loaded")
        triggerEnhancedEntranceAnimations()
      }, 800)
    }, 2500)
  })

  function triggerEnhancedEntranceAnimations() {
    const heroElements = [
      { selector: ".hero-title", delay: 0 },
      { selector: ".hero-subtitle", delay: 300 },
      { selector: ".hero-buttons", delay: 600 },
    ]

    heroElements.forEach(({ selector, delay }) => {
      const element = document.querySelector(selector)
      if (element) {
        setTimeout(() => {
          element.style.animation = `enhanced-entrance 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) both`
        }, delay)
      }
    })
    const sections = document.querySelectorAll("section")
    sections.forEach((section, index) => {
      setTimeout(() => {
        section.style.animation = `section-entrance 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) both`
      }, index * 200)
    })
  }

  let scrollToTopButton = null

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      if (!scrollToTopButton) {
        scrollToTopButton = document.createElement("button")
        scrollToTopButton.className = "scroll-to-top"
        scrollToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>'
        scrollToTopButton.style.cssText = `
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: linear-gradient(45deg, #ff0000, #cc0000);
          color: white;
          border: none;
          border-radius: 50%;
          width: 60px;
          height: 60px;
          cursor: pointer;
          z-index: 1000;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 4px 15px rgba(255, 0, 0, 0.3);
          animation: slideInUp 0.5s ease;
        `

        scrollToTopButton.addEventListener("click", () => {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          })
        })

        scrollToTopButton.addEventListener("mouseenter", function () {
          this.style.background = "linear-gradient(45deg, #cc0000, #aa0000)"
          this.style.transform = "scale(1.1) translateY(-2px)"
          this.style.boxShadow = "0 8px 25px rgba(255, 0, 0, 0.4)"
        })

        scrollToTopButton.addEventListener("mouseleave", function () {
          this.style.background = "linear-gradient(45deg, #ff0000, #cc0000)"
          this.style.transform = "scale(1) translateY(0)"
          this.style.boxShadow = "0 4px 15px rgba(255, 0, 0, 0.3)"
        })

        document.body.appendChild(scrollToTopButton)
      }
    } else {
      if (scrollToTopButton) {
        scrollToTopButton.style.animation = "slideOutDown 0.5s ease"
        setTimeout(() => {
          if (scrollToTopButton) {
            scrollToTopButton.remove()
            scrollToTopButton = null
          }
        }, 500)
      }
    }
  })
  function showNotification(message, type = "info") {
    const notification = document.createElement("div")
    notification.className = `notification notification-${type}`
    notification.textContent = message

    notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === "success" ? "#4CAF50" : "#ff0000"};
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `

    document.body.appendChild(notification)

    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.3s ease"
      setTimeout(() => {
        document.body.removeChild(notification)
      }, 300)
    }, 3000)
  }
  const enhancedStyle = document.createElement("style")
  enhancedStyle.textContent = `
    @keyframes enhanced-ripple {
      0% {
        transform: scale(0);
        opacity: 1;
      }
      100% {
        transform: scale(1);
        opacity: 0;
      }
    }
    
    @keyframes input-pulse-enhanced {
      0% { transform: scale(1) translateY(0); }
      50% { transform: scale(1.03) translateY(-3px); }
      100% { transform: scale(1.02) translateY(-2px); }
    }
    
    @keyframes enhanced-entrance {
      0% {
        transform: scale(0.8) translateY(60px) rotateX(20deg);
        opacity: 0;
      }
      100% {
        transform: scale(1) translateY(0) rotateX(0deg);
        opacity: 1;
      }
    }
    
    @keyframes section-entrance {
      0% {
        transform: translateY(40px);
        opacity: 0;
      }
      100% {
        transform: translateY(0);
        opacity: 1;
      }
    }
    
    .shimmer-active::before {
      opacity: 1 !important;
    }
    
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
    
    @keyframes ripple {
      to {
        transform: scale(2);
        opacity: 0;
      }
    }
    
    @keyframes inputPulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.02); }
      100% { transform: scale(1); }
    }
    
    @keyframes slideOutDown {
      from {
        transform: translateY(0);
        opacity: 1;
      }
      to {
        transform: translateY(100px);
        opacity: 0;
      }
    }
    
    .loaded .hero-title {
      animation: heroTitleEntrance 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
    }
    
    @keyframes heroTitleEntrance {
      0% {
        transform: scale(0.5) translateY(50px);
        opacity: 0;
      }
      100% {
        transform: scale(1) translateY(0);
        opacity: 1;
      }
    }
  `
  document.head.appendChild(enhancedStyle)
})
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
}
