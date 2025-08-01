window.onload = function() {
  const prevBtn = document.querySelector(('.prev_btn'))
  const nextBtn = document.querySelector(('.next_btn'))
  const dhikirNameShow = document.querySelector(('.dhikir_name'))
  const bengaliMeaning = document.querySelector(('.bengali_meaning'))
  const englishMeaning = document.querySelector(('.english_meaning'))
  const settingsBtn = document.querySelector(('.settings_btn'))
  const resetBtn = document.querySelector(('.reset_btn'))
  const soundBtn = document.querySelector(('.sound_btn'))
  const dhikirCounter = document.querySelector(('.dhikir_counter'))
  const countDhikir = document.querySelector(('.count_dhikir'))
  const countDhikirLimit = document.querySelector(('.count_dhikir_limit'))
  const total = document.querySelector(('.total'))
  const countTimes = document.querySelector(('.times'))
  const dhikirLabelList = document.querySelector(('.dhikir_label_list'))
  const closeBtn = document.querySelector(('.close_btn'))
  const arabicLabel = document.querySelectorAll('.arabic_label')
  const countInputValue = document.querySelectorAll('.count_value')
  const arabicText = document.querySelectorAll('.arabic_text')
  const bengaliLabel = document.querySelectorAll('.bengali_label')
  const englishLabel = document.querySelectorAll('.english_label')
  const touchEffect = new Audio('Samsung Touch.mp3')

  let countN = 0
  let totalNcount = 0
  let timesCount = 0
  let arrIndex = 0
  let setCountLimit;
  nextBtn.addEventListener('click', function() {
    if (arrIndex < arabicLabel.length - 1) {
      arrIndex++
      showMeaning(arrIndex)
      resetAll()
    } else {
      arrIndex = 0
      showMeaning(arrIndex)
      resetAll()
    }
  })
  prevBtn.addEventListener('click',
    function() {
      if (arrIndex > 0) {
        arrIndex--
        showMeaning(arrIndex)
        resetAll()
      } else {
        arrIndex = arabicLabel.length - 1;
        showMeaning(arrIndex)
        resetAll()
      }
    })
  dhikirCounter.addEventListener('click',
    function() {
      countN++
      totalNcount++
      countDhikir.innerText = countN
      total.innerText = `Total: ${totalNcount}`
      if (countN == setCountLimit) {
        countN = 0
        timesCount++
        countTimes.innerText = `Times: ${timesCount}`
      }
      if (soundBtn.classList.contains('ring'))
        touchEffect.play()
    })
  resetBtn.addEventListener('click',()=> {
      const userConfirm = confirm("Are you sure to reset all?")
      if(userConfirm) resetAll()
  })
  soundBtn.addEventListener('click',
    function() {
      this.classList.toggle('ring')
    })
  settingsBtn.addEventListener('click',
    () => {
      dhikirLabelList.classList.add('active')
    })
  closeBtn.addEventListener('click',
    () => {
      dhikirLabelList.classList.remove('active')
    })
  arabicText.forEach((val, ind) => {
    val.innerText = (arabicLabel[ind].innerText).trim()
  })
  countInputValue.forEach((val, ind) => {
    val.addEventListener('dblclick', function(e) {
      const value = val.innerText
      let inputTag = createElement('input', 'set_count_limit')
      inputTag.type = 'number'
      val.innerText = ''
      val.append(inputTag)
      inputTag.value = value

      inputTag.addEventListener('keyup', function(e) {
        if (e.key == 'Enter') {
          if(!(e.target.value <= 0 || e.target.value < 1)) {
            val.innerHTML = e.target.value
            showMeaning(arrIndex)
            resetAll()
          }
        }
      })

    })
  })
  // Utility functions
  function showMeaning(index) {
    let dhikirLimit = arabicLabel[index].getAttribute('data-limit')
    dhikirLimit = countInputValue[index].innerText
    dhikirNameShow.textContent = arabicLabel[index].innerText
    bengaliMeaning.textContent = bengaliLabel[index].innerText
    englishMeaning.textContent = englishLabel[index].innerText
    setCountLimit = dhikirLimit
    countDhikirLimit.innerText = `/ ${
    setCountLimit}`
  }
  showMeaning(arrIndex)
  function resetAll() {
    countN = 0
    totalNcount = 0
    timesCount = 0
    countDhikir.innerText = countN
    total.innerText = `Total: ${
    totalNcount
    }`
    countTimes.innerText = `Times: ${
    timesCount}`
  }
  function createElement(tagName,
    className) {
    const tag = document.createElement(tagName)
    tag.className = className || ''
    return tag
  }
}