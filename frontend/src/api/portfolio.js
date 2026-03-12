const BASE_URL = "http://127.0.0.1:8000"; // Make sure this matches your backend

export async function fetchAbout() {
  const res = await fetch(`${BASE_URL}/about`);
  return res.json();
}

export async function fetchProjects() {
  const res = await fetch(`${BASE_URL}/projects`);
  return res.json();
}

export async function fetchSkills() {
  const res = await fetch(`${BASE_URL}/skills`);
  return res.json();
}

export async function fetchResume() {
  const res = await fetch(`${BASE_URL}/resume`);
  return res.json();
}

export async function fetchContact() {
  const res = await fetch(`${BASE_URL}/contact`);
  return res.json();
}
