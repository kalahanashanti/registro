function showAlertSuccess() {
  document.getElementById("alert-success").classList.add("show");
}
function showAlertError() {
  document.getElementById("alert-danger").classList.add("show");
}
function hideAlerts() {
  document.getElementById("alert-success")?.classList.remove("show");
  document.getElementById("alert-danger")?.classList.remove("show");
}

function validarFormulario(e) {
  if (e && typeof e.preventDefault === "function") e.preventDefault();
  hideAlerts();

  const nombre = document.getElementById("nombre")?.value?.trim() ?? "";
  const apellido = document.getElementById("apellido")?.value?.trim() ?? "";
  const email = document.getElementById("email")?.value?.trim() ?? "";
  const password = document.getElementById("password1")?.value ?? "";
  const password2 = document.getElementById("password2")?.value ?? "";
  const terminos = !!document.getElementById("terminos")?.checked;

  if (!nombre || !apellido || !email || !password || !password2) {
    showAlertError();
    return false;
  }

  if (password.length < 6) {
    showAlertError();
    return false;
  }

  if (password !== password2) {
    showAlertError();
    return false;
  }

  if (!terminos) {
    showAlertError();
    return false;
  }

  showAlertSuccess();
  return true;
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registroForm") || document.querySelector("form");
  if (form) {
    form.addEventListener("submit", validarFormulario);
  } else {
    // Fallback si no hay <form> y solo hay botón
    const btn = document.getElementById("btn-registrar")
      || document.querySelector('button[type="submit"]')
      || document.querySelector("button");
    if (btn) btn.addEventListener("click", validarFormulario);
  }
});