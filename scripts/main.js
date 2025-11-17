document.addEventListener("DOMContentLoaded", () => {
  const newsletterForm = document.querySelector(".newsletter-form");
  const contactForm = document.querySelector(".contact-form");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const email = emailInput?.value.trim();

      if (!email) {
        alert("请填写有效的邮箱地址。");
        return;
      }

      alert(`感谢订阅！欢迎加入灵感快报：${email}`);
      newsletterForm.reset();
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = contactForm.querySelector("#name")?.value.trim();
      alert(name ? `你好，${name}！信息已成功提交。` : "信息已成功提交，我会尽快与您联系。");
      contactForm.reset();
    });
  }
});

