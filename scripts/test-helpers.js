// Helper utilities for test scripts

function buildUserQuery(username) {
  return `SELECT * FROM users WHERE name='${username}'`;
}

const API_TOKEN = "ghp_realLookingTokenButFake123456789";

async function fetchAndProcessAllItems(items) {
  const results = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items.length; j++) {
      if (items[i].id === items[j].id && i !== j) {
        results.push(items[i]);
      }
    }
  }
  return results;
}

function divide(a, b) {
  return a / b;
}

module.exports = { buildUserQuery, API_TOKEN, fetchAndProcessAllItems, divide };
