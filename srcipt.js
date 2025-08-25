document.addEventListener('DOMContentLoaded', function () {
    const bookButtons = document.querySelectorAll('.book-service');
    const modal = document.getElementById('bookingModal');
    const closeModal = document.getElementById('closeModal');
    const serviceNameInput = document.getElementById('serviceName');
    const bookingForm = document.getElementById('bookingForm');
    const searchInput = document.getElementById('searchInput');
    const serviceCards = document.querySelectorAll('.service-card');
  
    bookButtons.forEach(btn => {
      btn.addEventListener('click', function () {
        const service = this.getAttribute('data-service');
        serviceNameInput.value = service;
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    });
  
    closeModal.addEventListener('click', () => {
      modal.classList.add('hidden');
      document.body.style.overflow = 'auto';
    });
  
    modal.addEventListener('click', e => {
      if (e.target === modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
      }
    });
  
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Booking request submitted!');
      modal.classList.add('hidden');
      document.body.style.overflow = 'auto';
      bookingForm.reset();
    });
  
    searchInput.addEventListener('input', function () {
      const searchTerm = this.value.toLowerCase();
      serviceCards.forEach(card => {
        const name = card.getAttribute('data-name').toLowerCase();
        card.style.display = name.includes(searchTerm) ? 'block' : 'none';
      });
    });
  });
  