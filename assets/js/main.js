// Navbar shadow on scroll
document.addEventListener('scroll', () => {
  const nav = document.querySelector('.nav-elevate');
  if (!nav) return;
  if (window.scrollY > 8) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// IntersectionObserver: reveal sections on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// Smooth “back to top”
document.querySelectorAll('.back-to-top').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

/* ===== Table enhancements: sortable headers + mobile labels ===== */
/* ===== Table enhancements: sortable headers + mobile labels (multi-table) ===== */
(function enhanceTables() {
  const enhance = (table) => {
    const thead = table.querySelector('thead');
    const tbody = table.querySelector('tbody');
    if (!thead || !tbody) return;

    const headers = Array.from(thead.querySelectorAll('th'));
    const getRows = () => Array.from(tbody.querySelectorAll('tr'));

    // Make headers clickable for sorting
    headers.forEach((th, idx) => {
      th.classList.add('sortable');
      th.addEventListener('click', () => {
        const currentlyAsc = th.classList.contains('sort-asc');
        headers.forEach(h => h.classList.remove('sort-asc', 'sort-desc', 'sorted'));
        th.classList.add(currentlyAsc ? 'sort-desc' : 'sort-asc', 'sorted');

        const rows = getRows();
        const sorted = rows.slice().sort((a, b) => {
          const A = (a.children[idx].textContent || '').trim().toLowerCase();
          const B = (b.children[idx].textContent || '').trim().toLowerCase();

          // Numeric-aware compare
          const numA = parseFloat(A.replace(',', '.'));
          const numB = parseFloat(B.replace(',', '.'));
          const bothNumeric = !isNaN(numA) && !isNaN(numB);

          let comp = bothNumeric ? (numA - numB) : A.localeCompare(B, 'nl', { sensitivity: 'base' });
          return th.classList.contains('sort-asc') ? comp : -comp;
        });

        sorted.forEach(tr => tbody.appendChild(tr));

        // Highlight sorted column
        table.querySelectorAll('td, th').forEach(c => c.classList.remove('sorted'));
        Array.from(tbody.querySelectorAll('tr')).forEach(tr => {
          const cell = tr.children[idx];
          if (cell) cell.classList.add('sorted');
        });
      });
    });

    // Mobile labels
    const applyDataLabels = () => {
      const headerTexts = headers.map(h => (h.textContent || '').trim());
      tbody.querySelectorAll('tr').forEach(tr => {
        Array.from(tr.children).forEach((td, i) => {
          td.setAttribute('data-label', headerTexts[i] || '');
        });
      });
    };
    applyDataLabels();

    const mo = new MutationObserver(applyDataLabels);
    mo.observe(tbody, { childList: true, subtree: true });
  };

  document.querySelectorAll('.table-modern').forEach(enhance);
})();



// Contact form validation + success toast
(() => {
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else {
        event.preventDefault();
        const modalEl = form.closest('.modal');
        if (modalEl) {
          const modal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
          modal.hide();
        }
        const toast = document.createElement('div');
        toast.className = 'position-fixed bottom-0 end-0 p-3';
        toast.innerHTML = `
          <div class="toast align-items-center text-bg-success border-0 show" role="alert">
            <div class="d-flex">
              <div class="toast-body">Bericht verzonden (demo)</div>
              <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
          </div>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
        form.reset();
        form.classList.remove('was-validated');
      }
      form.classList.add('was-validated');
    }, false);
  });
})();
