/* ============================================================
   CONTACT JS v3 — Inline Form Logic
   ============================================================ */

const EMAILJS_SERVICE_ID  = 'service_t2g3ch9';   // User's actual service ID
const EMAILJS_TEMPLATE_ID = 'template_4wjoubk';  // Needs to be filled by user
const EMAILJS_PUBLIC_KEY  = 'ZWRvKUtQLVYlh7UPm';   // Needs to be filled by user

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Initialize EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY,
    });
  }

  // 1.5 Custom Select Logic
  const customSelect = document.getElementById('contactTypeCustom');
  if (customSelect) {
    const trigger = customSelect.querySelector('.select-trigger');
    const options = customSelect.querySelectorAll('.option');
    const hiddenInput = document.getElementById('contactType');
    const triggerText = trigger.querySelector('span');

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      customSelect.classList.toggle('active');
    });

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        const val = opt.getAttribute('data-value');
        const text = opt.textContent;
        
        // Update UI
        triggerText.textContent = text;
        customSelect.classList.add('has-value');
        customSelect.classList.remove('active');
        
        // Update Hidden Input
        hiddenInput.value = val;
        
        // Mark selected
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
      });
    });

    // Close on click outside
    document.addEventListener('click', () => {
      customSelect.classList.remove('active');
    });
  }

  // 2. Form Submission (Inline)
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const statusEl = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      statusEl.textContent = '';
      statusEl.className = 'form-status';

      // Prepare the data object manually
      const templateParams = {
        from_name: document.getElementById('contactName').value,
        from_email: document.getElementById('contactEmail').value,
        inquiry_type: document.getElementById('contactType').value,
        message: document.getElementById('contactMessage').value
      };

      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, EMAILJS_PUBLIC_KEY)
        .then(() => {
          submitBtn.textContent = 'Message Sent ✓';
          statusEl.textContent = 'Thank you! I will get back to you soon.';
          statusEl.classList.add('success');
          form.reset();
          setTimeout(() => {
            submitBtn.textContent = 'Send Message';
            submitBtn.disabled = false;
          }, 3000);
        })
        .catch((error) => {
          console.error('EmailJS Error:', error);
          submitBtn.textContent = 'Send Message';
          submitBtn.disabled = false;
          statusEl.textContent = 'Oops! Something went wrong. Error: ' + (error.text || 'Unknown Error');
          statusEl.classList.add('error');
        });
    });
  }

  // 3. Copy to Clipboard
  const copyBtns = document.querySelectorAll('.copy-btn');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute('data-copy');
      const originalText = btn.textContent;
      
      navigator.clipboard.writeText(textToCopy).then(() => {
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = originalText;
        }, 2000);
      });
    });
  });

});
