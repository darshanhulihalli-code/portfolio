/**
 * Personal Portfolio Interactive Script (jQuery)
 * Author: Darshan Hulihalli
 * Features:
 *  1. Responsive mobile navigation drawer
 *  2. Smooth scrolling & active section link highlighting
 *  3. Project category filtering
 *  4. Project detail modal (lightbox) with keyboard ESC support
 *  5. Client-side contact form validation with accessible error messages
 */

$(document).ready(function () {
  // 1. Mobile navigation toggle
  const $menuBtn = $('#mobileMenuBtn');
  const $mobileDrawer = $('#mobileDrawer');

  $menuBtn.on('click', function () {
    const isOpen = $mobileDrawer.hasClass('open');
    $mobileDrawer.toggleClass('open');
    $menuBtn.attr('aria-expanded', String(!isOpen));
  });

  // Close mobile drawer when a link is clicked
  $mobileDrawer.find('a').on('click', function () {
    $mobileDrawer.removeClass('open');
    $menuBtn.attr('aria-expanded', 'false');
  });

  // 2. Smooth scrolling and active link highlight on scroll
  const $sections = $('main section[id]');
  const $navLinks = $('.nav-link');

  $(window).on('scroll', function () {
    const scrollPos = $(window).scrollTop() + 120;
    $sections.each(function () {
      const top = $(this).offset().top;
      const height = $(this).outerHeight();
      const id = $(this).attr('id');
      if (scrollPos >= top && scrollPos < top + height) {
        $navLinks.removeClass('active');
        $navLinks.filter('[href="#' + id + '"]').addClass('active');
      }
    });
  });

  // 3. Interactive project filtering
  $('.filter-btn').on('click', function () {
    const filter = $(this).data('filter');
    $('.filter-btn').removeClass('active').attr('aria-pressed', 'false');
    $(this).addClass('active').attr('aria-pressed', 'true');

    if (filter === 'all') {
      $('.project-card').fadeIn(180);
    } else {
      $('.project-card').each(function () {
        const category = $(this).data('category');
        if (category === filter) {
          $(this).fadeIn(180);
        } else {
          $(this).hide();
        }
      });
    }
  });

  // 4. Project modal / lightbox viewer
  const $modal = $('#projectModal');
  const $modalTitle = $('#modalTitle');
  const $modalMeta = $('#modalMeta');
  const $modalImage = $('#modalImage');
  const $modalDesc = $('#modalDesc');

  $('.open-project-modal').on('click', function () {
    const $card = $(this).closest('.project-card');
    $modalTitle.text($card.data('title'));
    $modalMeta.text($card.data('meta'));
    $modalImage.attr('src', $card.data('image')).attr('alt', $card.data('title'));
    $modalDesc.text($card.data('details'));
    $modal.addClass('open').attr('aria-hidden', 'false');
    $('#closeModalBtn').trigger('focus');
  });

  function closeModal() {
    $modal.removeClass('open').attr('aria-hidden', 'true');
  }

  $('#closeModalBtn').on('click', closeModal);
  $modal.on('click', function (e) {
    if (e.target === this) {
      closeModal();
    }
  });
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $modal.hasClass('open')) {
      closeModal();
    }
  });

  // 5. Contact Form Validation (jQuery)
  function validateField($input, $errorBox, validatorFn, errorMessage) {
    const value = $.trim($input.val());
    if (!validatorFn(value)) {
      $input.addClass('is-invalid').attr('aria-invalid', 'true');
      $errorBox.text(errorMessage);
      return false;
    }
    $input.removeClass('is-invalid').attr('aria-invalid', 'false');
    $errorBox.text('');
    return true;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  $('#contactName').on('input blur', function () {
    validateField($(this), $('#contactNameError'), function (v) {
      return v.length >= 2;
    }, 'Please enter your name (at least 2 characters).');
  });

  $('#contactEmail').on('input blur', function () {
    validateField($(this), $('#contactEmailError'), function (v) {
      return emailPattern.test(v);
    }, 'Please enter a valid email address.');
  });

  $('#contactSubject').on('input blur', function () {
    validateField($(this), $('#contactSubjectError'), function (v) {
      return v.length >= 3;
    }, 'Please enter a brief subject (at least 3 characters).');
  });

  $('#contactMessage').on('input blur', function () {
    validateField($(this), $('#contactMessageError'), function (v) {
      return v.length >= 10;
    }, 'Please write a message of at least 10 characters.');
  });

  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const $status = $('#contactStatus');
    $status.removeClass('success error').hide();

    const validName = validateField($('#contactName'), $('#contactNameError'), function (v) {
      return v.length >= 2;
    }, 'Please enter your name (at least 2 characters).');

    const validEmail = validateField($('#contactEmail'), $('#contactEmailError'), function (v) {
      return emailPattern.test(v);
    }, 'Please enter a valid email address.');

    const validSubject = validateField($('#contactSubject'), $('#contactSubjectError'), function (v) {
      return v.length >= 3;
    }, 'Please enter a brief subject (at least 3 characters).');

    const validMessage = validateField($('#contactMessage'), $('#contactMessageError'), function (v) {
      return v.length >= 10;
    }, 'Please write a message of at least 10 characters.');

    if (validName && validEmail && validSubject && validMessage) {
      const senderName = $.trim($('#contactName').val());
      $status
        .addClass('success')
        .text('Thank you, ' + senderName + '. Your message has been validated and prepared for Darshan Hulihalli (+91 82178 55768).')
        .fadeIn(180);
      this.reset();
    } else {
      $status
        .addClass('error')
        .text('Please fix the highlighted fields before sending your message.')
        .fadeIn(180);
    }
  });

  $('#contactResetBtn').on('click', function () {
    $('#contactForm .form-control').removeClass('is-invalid').attr('aria-invalid', 'false');
    $('#contactForm .field-error').text('');
    $('#contactStatus').removeClass('success error').hide();
  });
});
