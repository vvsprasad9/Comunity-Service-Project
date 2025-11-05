// --- ADD THIS at the top ---
const API_BASE_URL = 'http://localhost:5000';

document.addEventListener('DOMContentLoaded', () => {
  const shareForm = document.getElementById('shareForm');
  const rentList = document.getElementById('rentList');
  const dashboard = document.querySelector('.dashboard');
  const trainingList = document.getElementById('trainingList');

  /* ===== Share Page ===== */
  if (shareForm) {
    shareForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('resourceName').value;
      const description = document.getElementById('resourceDesc').value;
      const pricePerDay = document.getElementById('resourcePrice').value;

      try {
        const res = await fetch(`${API_BASE_URL}/api/resources`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include', // <--- IMPORTANT
          body: JSON.stringify({ name, description, pricePerDay }),
        });

        const data = await res.json();
        if (res.ok) {
          alert('Resource shared successfully!');
          window.location.href = 'dashboard.html';
        } else if (res.status === 401) {
          alert('You must be logged in to share.');
          window.location.href = 'login.html';
        } else {
          alert(`Error: ${data.message}`);
        }
      } catch (err) {
        console.error(err);
        alert('Server error.');
      }
    });
  }

  /* ===== Rent Page ===== */
  if (rentList) {
    loadRentList();
  }

  /* ===== Dashboard ===== */
  if (dashboard) {
    loadDashboard();
  }

  /* ===== Training Page ===== */
  if (trainingList) {
    loadTrainings();
  }
});

/* --- Re-usable Functions --- */

async function loadRentList() {
  const rentList = document.getElementById('rentList');
  try {
    const res = await fetch(`${API_BASE_URL}/api/resources`);
    const resources = await res.json();
    if (resources.length === 0) {
      rentList.innerHTML = '<p>No tools are currently available for rent.</p>';
      return;
    }
    rentList.innerHTML = resources
      .map(
        (item) => `
      <div class="rent-card">
        <img src="${item.image || 'assets/images/tools/placeholder.jpg'}" alt="${
          item.name
        }">
        <div class="info">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <p><strong>₹${item.pricePerDay}</strong> / day</p>
          <button class="btn" onclick="rentItem('${item._id}')">Rent Now</button>
        </div>
      </div>
    `
      )
      .join('');
  } catch (err) {
    console.error(err);
    rentList.innerHTML = '<p>Failed to load tools.</p>';
  }
}

async function rentItem(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/rentals/${id}`, {
      method: 'POST',
      credentials: 'include', // <--- IMPORTANT
    });
    const data = await res.json();
    if (res.ok) {
      alert('Rental request submitted successfully!');
    } else if (res.status === 401) {
      alert('You must be logged in to rent an item.');
      window.location.href = 'login.html';
    } else {
      alert(`Error: ${data.message}`);
    }
  } catch (err) {
    console.error(err);
    alert('Server error.');
  }
}

async function loadDashboard() {
  fetchUserResources();
  fetchUserRentals();
  fetchUserTrainings();
}

async function fetchUserResources() {
  const container = document.getElementById('userResources');
  try {
    const res = await fetch(`${API_BASE_URL}/api/resources/myresources`, {
      credentials: 'include', // <--- IMPORTANT
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    if (data.length === 0) {
      container.innerHTML = '<p>You have not shared any resources yet.</p>';
      return;
    }
    container.innerHTML = data
      .map((item) => `<p>• ${item.name} (₹${item.pricePerDay}/day)</p>`)
      .join('');
  } catch (err) {
    container.innerHTML = `<p>Could not load resources: ${err.message}</p>`;
  }
}

async function fetchUserRentals() {
  const container = document.getElementById('userRentals');
  try {
    const res = await fetch(`${API_BASE_URL}/api/rentals/myrentals`, {
      credentials: 'include', // <--- IMPORTANT
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    if (data.length === 0) {
      container.innerHTML = '<p>You have no active rentals.</p>';
      return;
    }
    container.innerHTML = data
      .map((item) => `<p>• ${item.resource.name} (Status: ${item.status})</p>`)
      .join('');
  } catch (err) {
    container.innerHTML = `<p>Could not load rentals: ${err.message}</p>`;
  }
}

async function fetchUserTrainings() {
  const container = document.getElementById('userTrainings');
  try {
    const res = await fetch(`${API_BASE_URL}/api/trainings/myenrollments`, {
      credentials: 'include', // <--- IMPORTANT
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    if (data.length === 0) {
      container.innerHTML = '<p>You are not enrolled in any trainings.</p>';
      return;
    }
    container.innerHTML = data
      .map(
        (item) =>
          `<p>• ${item.training.title} (Trainer: ${item.training.trainerName})</p>`
      )
      .join('');
  } catch (err) {
    container.innerHTML = `<p>Could not load enrollments: ${err.message}</p>`;
  }
}

async function loadTrainings() {
  const trainingList = document.getElementById('trainingList');
  try {
    const res = await fetch(`${API_BASE_URL}/api/trainings`);
    const trainings = await res.json();
    if (trainings.length === 0) {
      trainingList.innerHTML = '<p>No trainings are scheduled at this time.</p>';
      return;
    }
    trainingList.innerHTML = trainings
      .map(
        (item) => `
      <div class="training-card">
        <img src="${item.image || 'assets/images/trainings/workshop.jpg'}" alt="${
          item.title
        }">
        <div class="training-info">
          <h3>${item.title}</h3>
          <p><strong>Trainer:</strong> ${item.trainerName}</p>
          <p><strong>Fee:</strong> ₹${item.fee}</p>
          <button class="btn" onclick="enrollInTraining('${item._id}')">Enroll</button>
        </div>
      </div>
    `
      )
      .join('');
  } catch (err) {
    console.error(err);
    trainingList.innerHTML = '<p>Failed to load training sessions.</p>';
  }
}

async function enrollInTraining(id) {
  try {
    const res = await fetch(`${API_BASE_URL}/api/trainings/${id}/enroll`, {
      method: 'POST',
      credentials: 'include', // <--- IMPORTANT
    });
    const data = await res.json();
    if (res.ok) {
      alert('Enrollment successful! Check your dashboard.');
    } else if (res.status === 401) {
      alert('You must be logged in to enroll.');
      window.location.href = 'login.html';
    } else {
      alert(`Error: ${data.message}`);
    }
  } catch (err) {
    console.error(err);
    alert('Server error.');
  }
}

