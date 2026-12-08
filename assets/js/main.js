/**
 * Asriga Landing Page — Interactive jQuery Controller
 * Handles smooth scrolling, scroll-reveal animations, interactive tabs,
 * currency switcher, code snippet switcher + copy, pricing toggle,
 * volume calculator, FAQ accordion, mobile drawer, and modal forms.
 */
$(function () {
  'use strict';

  var $window = $(window);
  var $header = $('.site-header');

  // 1. Dismissible Announcement Bar
  $('.announcement-close').on('click', function () {
    $(this).closest('.announcement-bar').slideUp(240);
  });

  // 2. Sticky Header Scroll State & Scroll Reveal
  function handleScroll() {
    var scrollTop = $window.scrollTop();
    $header.toggleClass('is-scrolled', scrollTop > 24);

    var triggerBottom = scrollTop + $window.height() * 0.9;
    $('.reveal').each(function () {
      var $el = $(this);
      if (!$el.hasClass('is-visible') && $el.offset().top < triggerBottom) {
        $el.addClass('is-visible');
      }
    });
  }

  $window.on('scroll resize', handleScroll);
  handleScroll();

  // 3. Smooth Anchor Scrolling
  $('a[href^="#"]').on('click', function (e) {
    var targetId = $(this).attr('href');
    if (targetId.length > 1 && $(targetId).length) {
      e.preventDefault();
      var offset = $(targetId).offset().top - 78;
      $('html, body').animate({ scrollTop: offset }, 550);
      $('.mobile-drawer').slideUp(200);
    }
  });

  // 4. Mobile Navigation Drawer
  $('.mobile-menu-btn').on('click', function () {
    var $drawer = $('.mobile-drawer');
    var expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', !expanded);
    $drawer.slideToggle(240);
  });

  // 5. Interactive Feature Tabs
  $('.tab-btn').on('click', function () {
    var target = $(this).data('tab');
    $('.tab-btn').removeClass('is-active');
    $(this).addClass('is-active');

    $('.tab-panel').removeClass('is-active');
    $('#' + target).addClass('is-active');
  });

  // 6. Live Currency Localization Switcher (Checkout Preview)
  var currencyRates = {
    USD: { symbol: '$', amount: '49.00', tax: 'US Sales Tax handled automatically' },
    EUR: { symbol: '€', amount: '45.50', tax: 'EU VAT (21%) calculated & remitted' },
    GBP: { symbol: '£', amount: '38.90', tax: 'UK VAT included • Local Faster Payments' },
    JPY: { symbol: '¥', amount: '7,400', tax: 'JCT compliant • Konbini & PayPay ready' }
  };

  $('.currency-pill').on('click', function () {
    var code = $(this).data('currency');
    var info = currencyRates[code];
    if (!info) return;

    $('.currency-pill').removeClass('is-active');
    $(this).addClass('is-active');

    $('.mock-price').fadeOut(120, function () {
      $(this).text(info.symbol + info.amount + ' ' + code).fadeIn(180);
    });
    $('.mock-meta').text(info.tax);
  });

  // 7. Developer Code Snippet Tabs & Copy
  $('.code-tab').on('click', function () {
    var lang = $(this).data('lang');
    $('.code-tab').removeClass('is-active');
    $(this).addClass('is-active');

    $('.code-snippet').removeClass('is-active');
    $('#code-' + lang).addClass('is-active');
  });

  $('.copy-btn').on('click', function () {
    var $btn = $(this);
    var text = $('.code-snippet.is-active').text().trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    }
    $btn.text('Copied ✓');
    setTimeout(function () {
      $btn.text('Copy');
    }, 1800);
  });

  // 8. Monthly / Annual Billing Toggle
  var isAnnual = false;
  $('.switch-track').on('click', function () {
    isAnnual = !isAnnual;
    $(this).toggleClass('is-annual', isAnnual);

    $('.js-price-val').each(function () {
      var $el = $(this);
      var targetPrice = isAnnual ? $el.data('annual') : $el.data('monthly');
      $el.fadeOut(120, function () {
        $el.text(targetPrice).fadeIn(160);
      });
    });
  });

  // 9. Interactive Volume & Savings Calculator
  function updateCalculator() {
    var volume = parseInt($('#volume-slider').val(), 10) || 25000;
    var formattedVol = '$' + volume.toLocaleString('en-US');
    // Estimated 1.4% savings vs legacy multi-tool stack + tax overhead
    var estimatedSavings = Math.round(volume * 0.014);
    $('#volume-display').text(formattedVol);
    $('#savings-display').text('$' + estimatedSavings.toLocaleString('en-US') + '/mo');
  }

  $('#volume-slider').on('input change', updateCalculator);
  updateCalculator();

  // 10. FAQ Accordion
  $('.faq-question').on('click', function () {
    var $item = $(this).closest('.faq-item');
    var $answer = $item.find('.faq-answer');

    if ($item.hasClass('is-open')) {
      $item.removeClass('is-open');
      $answer.slideUp(220);
    } else {
      $('.faq-item.is-open').removeClass('is-open').find('.faq-answer').slideUp(220);
      $item.addClass('is-open');
      $answer.slideDown(260);
    }
  });

  // 11. Demo / Get Started Modal
  $('.js-open-modal').on('click', function (e) {
    e.preventDefault();
    $('#demo-modal').css('display', 'flex').hide().fadeIn(200);
  });

  $('.modal-close, #demo-modal').on('click', function (e) {
    if (e.target === this) {
      $('#demo-modal').fadeOut(180);
    }
  });

  $('#demo-form').on('submit', function (e) {
    e.preventDefault();
    var email = $('#demo-email').val().trim();
    if (!email) return;
    $(this).html(
      '<div style="text-align:center; padding: 16px 0;">' +
        '<div style="font-size:2rem; color:var(--accent-mint); margin-bottom:8px;">✓</div>' +
        '<h3 style="margin-bottom:8px;">Sandbox Ready</h3>' +
        '<p style="color:var(--text-secondary); font-size:0.92rem;">We sent an instant API key & onboarding link to <strong>' +
        $('<div>').text(email).html() +
        '</strong>.</p>' +
      '</div>'
    );
  });

  // 12. Footer Newsletter Form
  $('#newsletter-form').on('submit', function (e) {
    e.preventDefault();
    var $input = $(this).find('input[type="email"]');
    var email = $input.val().trim();
    if (!email) return;
    $('.newsletter-msg')
      .css('color', 'var(--accent-mint)')
      .text('Subscribed! Check your inbox for Asriga product updates.');
    $input.val('');
  });
});
