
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
      emailRedirectTo: window.location.origin + "/login.html"
    }
  });

  if (error) {
    alert(error.message);
    return;
  }

  alert("Registration successful! Please check your email to verify your account.");
  window.location.href = "login.html";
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
  window.location.href = "index.html";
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
