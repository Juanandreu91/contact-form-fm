

const form = document.querySelector("form");

// inputs

const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");
const email = document.querySelector("#email");
const message = document.querySelector("#message");
const consent = document.querySelector('input[name="consent"]');
const queryType = document.querySelectorAll('input[name="queryType"]');
const toast = document.querySelector(".toast");

const errors = {
    firstName: document.querySelector("#firstName + .error"),
    lastName: document.querySelector("#lastName + .error"),
    email: document.querySelector("#email + .error"),
    message: document.querySelector("#message + .error"),
    queryType: document.querySelector(".radio-group + .error"),
    consent: document.querySelector('.consent-field .error'),
};


// validacion

function isRequired(value) {
  return value.trim() !== "";
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getSelectedQueryType() {
  return Array.from(queryType).find(r => r.checked)?.value || "";
}

// validacion de la logica 

function validateForm() {
  const formErrors = {};

  if (!isRequired(firstName.value)) {
    formErrors.firstName = "This field is required";
  }

  if (!isRequired(lastName.value)) {
    formErrors.lastName = "This field is required";
  }

  if (!isRequired(email.value)) {
    formErrors.email = "This field is required";
  } else if (!isValidEmail(email.value)) {
    formErrors.email = "Please enter a valid email address";
  }

  if (!isRequired(message.value)) {
    formErrors.message = "This field is required";
  }

  if (!getSelectedQueryType()) {
    formErrors.queryType = "Please select a query type";
  }

  if (!consent.checked) {
    formErrors.consent =
      "To submit this form, please consent to being contacted";
  }

  return formErrors;
}

// renderizar UI

function showErrors(formErrors) {
  // limpiar primero
  Object.values(errors).forEach(el => {
    if (el) el.textContent = "";
  });

  document.querySelectorAll(".input-error").forEach(input => {
    input.classList.remove("input-error");
  });

  // pintar errores
  Object.keys(formErrors).forEach(key => {
    if (errors[key]) {
      errors[key].textContent = formErrors[key];
    }
    const input = document.querySelector(`#${key}`);

    if (input) {
      input.classList.add("input-error");
    }

  });
}

function clearErrors() {
  Object.values(errors).forEach(el => {
    if (el) el.textContent = "";
  });

  document.querySelectorAll(".input-error").forEach(input => {
    input.classList.remove("input-error");
  });
}

// toast exito

function showSuccessToast() {
  toast.hidden = false;
  setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

// flujo de envio

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formErrors = validateForm();

  if (Object.keys(formErrors).length > 0) {
    showErrors(formErrors);
    return;
  }

  clearErrors();
  showSuccessToast();
  form.reset();
});


