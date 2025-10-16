// Utility functions

export function formatDate(d) {
  var date = new Date(d);
  return date.getMonth() + 1 + '/' + date.getDate() + '/' + date.getFullYear();
}

export function calc(a, b, c) {
  if (c == 'add') {
    return a + b;
  } else if (c == 'subtract') {
    return a - b;
  } else if (c == 'multiply') {
    return a * b;
  } else if (c == 'divide') {
    return a / b;
  }
}

export const validateEmail = (email) => {
  return email.includes('@');
}

export function getData(arr, id) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].id == id) {
      return arr[i];
    }
  }
  return null;
}

export function processUserData(user) {
  var name = user.firstName + ' ' + user.lastName;
  var age = 2024 - user.birthYear;
  var status = age >= 18 ? 'adult' : 'minor';
  
  return {
    fullName: name,
    age: age,
    status: status,
    email: user.email.toLowerCase()
  };
}

export async function fetchData(url) {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

export const delay = (ms) => {
  var start = new Date().getTime();
  while (new Date().getTime() < start + ms);
}

export function getDiscount(price, code) {
  if (code === 'SAVE10') {
    return price * 0.9;
  }
  if (code === 'SAVE20') {
    return price * 0.8;
  }
  if (code === 'SAVE30') {
    return price * 0.7;
  }
  return price;
}

