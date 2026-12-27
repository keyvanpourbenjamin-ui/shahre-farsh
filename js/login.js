"use strict";
const phoneNumber = document.querySelector("#phoneNumber");
const phoneMessage = document.querySelector("#phoneMessage");
const continueButton = document.querySelector("#continueButton");
const phoneSection = document.querySelector("#phoneSection");
phoneNumber.addEventListener("input", () => {
  const value = phoneNumber.value;

  if (/[^0-9]/.test(value)) {
    phoneMessage.textContent = "لطفاً فقط عدد وارد کنید";
    phoneMessage.className = "text-xs mt-2 text-red-600";
  } else if (value.length === 0) {
    phoneMessage.textContent = "";
  } else if (value.length < 11) {
    phoneMessage.textContent = "شماره تلفن باید ۱۱ رقم باشد";
    phoneMessage.className = "text-xs mt-2 text-red-600";
  } else if (!/^09[0-9]{9}$/.test(value)) {
    phoneMessage.textContent = "شماره تلفن معتبر نیست";
    phoneMessage.className = "text-xs mt-2 text-red-600";
  } else {
    phoneMessage.textContent = "شماره تلفن معتبر است";
    phoneMessage.className = "text-xs mt-2 text-green-600";
  }
});
const codeSection = document.querySelector("#codeSection");
const verificationCode = document.querySelector("#verificationCode");
const codeMessage = document.querySelector("#codeMessage");
const verifyButton = document.querySelector("#verifyButton");
continueButton.addEventListener("click", () => {
  const value = phoneNumber.value;
  if (!/^09[0-9]{9}$/.test(value)) {
    phoneMessage.textContent = "لطفاً شماره موبایل معتبر وارد کنید";
    phoneMessage.className = "text-xs mt-2 text-red-600";
    phoneNumber.focus();
    return;
  }
  phoneSection.classList.add("hidden");
  codeSection.classList.remove("hidden");
  verificationCode.focus();
});
const welcomeSection = document.querySelector("#welcomeSection");
const welcomePhone = document.querySelector("#welcomePhone");
const correctCode = "123456";
verificationCode.addEventListener("input", () => {
  const value = verificationCode.value;

  if (/[^0-9]/.test(value)) {
    codeMessage.textContent = "لطفاً فقط عدد وارد کنید";
    codeMessage.className = "text-xs mt-2 text-red-600";
  }
  else if (value.length === 0) {
    codeMessage.textContent = "";
  }
  else if (value.length < 6) {
    codeMessage.textContent = "کد تأیید باید ۶ رقم باشد";
    codeMessage.className = "text-xs mt-2 text-red-600";
  }
  else if (!/^[0-9]{6}$/.test(value)) {
    codeMessage.textContent = "کد تأیید معتبر نیست";
    codeMessage.className = "text-xs mt-2 text-red-600";
  }
  else {
    codeMessage.textContent = "کد وارد شده صحیح است";
    codeMessage.className = "text-xs mt-2 text-green-600";
  }
});
verifyButton.addEventListener("click", () => {
  const value = verificationCode.value;
welcomePhone.textContent = phoneNumber.value;
  if (!/^[0-9]{6}$/.test(value)) {
    codeMessage.textContent = "لطفاً یک کد شش رقمی وارد کنید";
    codeMessage.className = "text-xs mt-2 text-red-600";
    verificationCode.focus();
    return;
  }
  if (value === correctCode) {
    codeSection.classList.add("hidden");
    welcomeSection.classList.remove("hidden");
  }
  else {
    codeMessage.textContent = "کد وارد شده اشتباه است";
    codeMessage.className = "text-xs mt-2 text-red-600";
    verificationCode.focus();
  }
});
