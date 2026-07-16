export function validateEmail(email) {
  return typeof email === 'string' && email.trim().includes('@');
}

export function validateStudentId(studentId) {
  return /^\d{8}$/.test(String(studentId).trim());
}

export function validateForm(values) {
  const emailIsValid = validateEmail(values.email);
  const studentIdIsValid = validateStudentId(values.studentId);

  return {
    isValid: emailIsValid && studentIdIsValid,
    errors: {
      email: emailIsValid ? '' : 'Email must include an @ symbol.',
      studentId: studentIdIsValid ? '' : 'Student ID must be exactly 8 digits.'
    }
  };
}

export function initializeStudentSettingsForm(formSelector = '#student-settings-form') {
  if (typeof document === 'undefined') {
    return;
  }

  const form = document.querySelector(formSelector);
  if (!form) {
    return;
  }

  const fullNameInput = form.querySelector('#fullName');
  const studentIdInput = form.querySelector('#studentId');
  const emailInput = form.querySelector('#email');
  const statusMessage = document.getElementById('form-status');
  const submitButton = form.querySelector('button[type="submit"]');

  const setStatus = (message, type = 'success') => {
    if (!statusMessage) {
      return;
    }

    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.hidden = false;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const values = {
      fullName: fullNameInput?.value?.trim() ?? '',
      studentId: studentIdInput?.value?.trim() ?? '',
      email: emailInput?.value?.trim() ?? ''
    };

    const validation = validateForm(values);

    if (!validation.isValid) {
      const firstError = Object.values(validation.errors).find(Boolean);
      setStatus(firstError || 'Please fix the highlighted fields.', 'error');
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Saving...';
    }

    window.setTimeout(() => {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = 'Save Changes';
      }

      setStatus(`Saved changes for ${values.fullName || 'your profile'}.`, 'success');
      form.reset();
    }, 900);
  });
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    initializeStudentSettingsForm();
  });
}
