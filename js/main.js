// banner

$(".web-banner-inner").slick({
  dots: true,
  infinite: true,
  arrows: false,
  slidesToShow: 1,
  slidesToScroll: 1,
  // centerMode: true,
  // variableWidth: false,
  autoplay: true,
  autoplaySpeed: 2000,
});

// nav bar

$(".navbar-toggler").click(function () {
  $(".navbar-collapse").toggleClass("menu-visible");
  $(".menu_overlay").toggleClass("menu-visible");
  $("body").css("overflow", "hidden");
});

$(".menu_close_btn").click(function () {
  $(".navbar-collapse").removeClass("menu-visible");
  $(".navbar-collapse").removeClass("show");
  $(".menu_overlay").removeClass("menu-visible");
  $("body").css("overflow", "auto");
});

$(".menu_overlay").click(function () {
  $(".menu_overlay").removeClass("menu-visible");
  $(".navbar-collapse").removeClass("show");
  $(".navbar-collapse").removeClass("menu-visible");
  $("body").css("overflow", "auto");
});

//   fixed header

$(window).scroll(function () {
  if ($(window).scrollTop() >= 50) {
    $(".web-header").addClass("fixed-header");
    $("nav div").addClass("visible-title");
  } else {
    $(".web-header").removeClass("fixed-header");
    $("nav div").removeClass("visible-title");
  }
});

//   back to top

var btn = $("#toTop");

$(window).scroll(function () {
  if ($(window).scrollTop() > 300) {
    btn.addClass("show");
  } else {
    btn.removeClass("show");
  }
});

btn.on("click", function (e) {
  e.preventDefault();
  $("html, body").animate({ scrollTop: 0 }, "300");
});

// tools img

$(".hardware-bottom-slider").slick({
  dots: false,
  infinite: true,
  arrows: false,
  slidesToShow: 3,
  slidesToScroll: 4,
  // centerMode: true,
  // variableWidth: false,
  autoplay: true,
  autoplaySpeed: 2000,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
});


$(".testimonials-outer").slick({
  dots: true,
  infinite: true,
  arrows: false,
  slidesToShow: 1,
  slidesToScroll: 1,
  // centerMode: true,
  // variableWidth: false,
  autoplay: true,
  autoplaySpeed: 2000,
});

// loader

$(window).on('load',function(){
	setTimeout(function(){ 
	$('.page-loader').fadeOut('slow');
	},100);
});

