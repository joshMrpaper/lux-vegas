
const SUPABASE_URL = "https://vrykruwslkdivmbywstx.supabase.co";
const SUPABASE_KEY = "sb_publishable_H9FRfuq9XaAJwKDEVtWTEw_PQK_FMAQ";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// CUSTOMER REGISTRATION
async function registerUser(fullName, email, phone, password) {
  const { data, error } = await supabaseClient.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        full_name: fullName,
        phone: phone
      },
      emailRedirectTo: window.location.origin + "/lux-vegas/login.html"
    }
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert("Registration successful! Please check your email to verify your account.");
  window.location.href = "dashboard.html";
}

// CUSTOMER LOGIN
async function loginUser(email, password) {
  const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert("Welcome to LUX VEGAS!");
  window.location.href = "dashboard.html";
}

// CUSTOMER LOGOUT
async function logoutUser() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    alert(error.message);
    return;
  }

  window.location.href = "login.html";
}

function connectSignupForm() {
  const form = document.getElementById("signupForm");

  if (!form) return;

  form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const phone = form.elements["phone"].value.trim();
    const password = form.elements["password"].value;

    await registerUser(name, email, phone, password);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", connectSignupForm);
} else {
  connectSignupForm();
}

function connectLoginForm() {
  const form = document.getElementById("loginForm");

  if (!form) return;

  form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = form.elements["email"].value.trim();
    const password = form.elements["password"].value;

    await loginUser(email, password);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", connectLoginForm);
} else {
  connectLoginForm();
}
