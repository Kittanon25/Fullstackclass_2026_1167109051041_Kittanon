document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  const senderNameInput = document.getElementById("senderName");
  const senderEmailInput = document.getElementById("senderEmail");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");

  function setFieldError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      inputEl.classList.add("invalid");
      errorEl.textContent = message;
      return false;
    }
    inputEl.classList.remove("invalid");
    errorEl.textContent = "";
    return true;
  }

  function validateContactForm() {
    const nameVal = senderNameInput.value.trim();
    const emailVal = senderEmailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const messageVal = messageInput.value.trim();

    const isNameValid = setFieldError(
      senderNameInput,
      "senderNameError",
      nameVal === "" ? "กรุณากรอกชื่อผู้ติดต่อ" : ""
    );

    let emailError = "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailVal === "") {
      emailError = "กรุณากรอกอีเมล";
    } else if (!emailPattern.test(emailVal)) {
      emailError = "รูปแบบอีเมลไม่ถูกต้อง";
    }
    const isEmailValid = setFieldError(senderEmailInput, "senderEmailError", emailError);

    const isSubjectValid = setFieldError(
      subjectInput,
      "subjectError",
      subjectVal === "" ? "กรุณากรอกหัวข้อที่ต้องการติดต่อ" : ""
    );

    const isMessageValid = setFieldError(
      messageInput,
      "messageError",
      messageVal === "" ? "กรุณากรอกข้อความ" : ""
    );

    return isNameValid && isEmailValid && isSubjectValid && isMessageValid;
  }

  [
    { el: senderNameInput, errId: "senderNameError" },
    { el: senderEmailInput, errId: "senderEmailError" },
    { el: subjectInput, errId: "subjectError" },
    { el: messageInput, errId: "messageError" },
  ].forEach(({ el, errId }) => {
    el.addEventListener("input", () => {
      if (el.value.trim() !== "") {
        setFieldError(el, errId, "");
      }
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const isAllValid = validateContactForm();

    if (!isAllValid) {
      alert("กรุณากรอกข้อมูลให้ครบถ้วนก่อนส่งข้อความ");
      return;
    }

    alert("ส่งข้อความเสร็จสิ้น");
    contactForm.reset();
  });
});
