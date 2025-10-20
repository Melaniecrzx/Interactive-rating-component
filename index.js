const valueSelected = document.getElementById('value-selected');
const rateBtn = document.querySelectorAll('.button');
const ratingCard = document.getElementById('rating-card');
const thanksCard = document.getElementById('thanks-card');
const submitBtn = document.getElementById('submit-btn');

let selectedValue = null;

const getValue = (btn) => {
    console.log(btn.value);
    selectedValue = btn.value;
    valueSelected.textContent = selectedValue;
}

const hidePage = () => {
  if (selectedValue === null) {
    alert('Please select a rating before submitting.');
  } else {
      ratingCard.classList.add('hidden');
      thanksCard.classList.remove('hidden');
  }
}

const changeBtn = () => {
  rateBtn.forEach(btn => {
    btn.classList.remove('bg-[var(--orange500)]', 'text-white');
    btn.classList.add('bg-[var(--grey900)]', 'text-[var(--grey500)]');
  });
}

rateBtn.forEach(btn => {
  btn.addEventListener('click', () => {
    changeBtn();
    btn.classList.add('bg-[var(--orange500)]', 'text-white');
    getValue(btn);
  });
});

submitBtn.addEventListener('click', hidePage);