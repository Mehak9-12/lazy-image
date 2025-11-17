// Lazy loading images
const allImages = document.querySelectorAll('img[data-src]');

const loadImg = function (entries, observer) {
  console.log(entries); //entries all methods
  const [entry] = entries; // particular entry
  console.log(entry);

  // Guard clause
  if (!entry.isIntersecting) return; // key value is intersecting

  // Replacing src with data src
  entry.target.src = entry.target.dataset.src; //using dataset as we have used data attribute followed by name src

  entry.target.addEventListener('load', function () {
    // load is action
    entry.target.classList.remove('lazy-img');
  });

  observer.unobserve(entry.target); //observer and  unobserve pre-defined
};

const imgObserver = new IntersectionObserver(loadImg, {
  threshold: 0, // with respect to view port height
  root: null,
});

allImages.forEach((img) => imgObserver.observe(img));
