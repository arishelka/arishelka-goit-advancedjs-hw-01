const STORAGE_KEY = 'feedback-form-state';

const formEl = document.querySelector('.feedback-form');

let formData = { email: '', message: '' };

populateForm();

formEl.addEventListener('input', event => {
  formData[event.target.name] = event.target.value;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

formEl.addEventListener('submit', event => {
  event.preventDefault();

  const { email, message } = formData;

  if (!email.trim() || !message.trim()) {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  localStorage.removeItem(STORAGE_KEY);
  formEl.reset();
  formData = { email: '', message: '' };
});

function populateForm() {
  const savedState = localStorage.getItem(STORAGE_KEY);

  if (!savedState) {
    return;
  }

  try {
    const { email = '', message = '' } = JSON.parse(savedState);

    formData = { email, message };
    formEl.elements.email.value = email;
    formEl.elements.message.value = message;
  } catch (error) {
    console.error('Cannot restore form state:', error);
  }
}
