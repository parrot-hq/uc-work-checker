const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Root redirect
router.get('/', function (req, res) {
  res.redirect('/start')
})

// -----------------------------------------------
// CLAIMING UC
// -----------------------------------------------
router.post('/claiming-uc-answer', function (req, res) {
  var claiming = req.session.data['claiming-uc']
  if (!claiming) {
    req.session.data['errors'] = { 'claiming-uc': 'Select yes if you are currently claiming Universal Credit' }
    return res.redirect('/claiming-uc')
  }
  req.session.data['errors'] = {}
  if (claiming === 'yes') {
    res.redirect('/work-type')
  } else {
    res.redirect('/not-on-uc')
  }
})

// -----------------------------------------------
// WORK TYPE
// -----------------------------------------------
router.post('/work-type-answer', function (req, res) {
  var workType = req.session.data['work-type']
  if (!workType) {
    req.session.data['errors'] = { 'work-type': 'Select the type of work you are considering' }
    return res.redirect('/work-type')
  }
  req.session.data['errors'] = {}
  res.redirect('/caring')
})

// -----------------------------------------------
// CARING RESPONSIBILITIES
// -----------------------------------------------
router.post('/caring-answer', function (req, res) {
  var caring = req.session.data['caring']
  if (!caring) {
    req.session.data['errors'] = { 'caring': 'Select your caring responsibilities, or select "No caring responsibilities"' }
    return res.redirect('/caring')
  }
  req.session.data['errors'] = {}
  if (caring === 'child-under-3' || caring === 'carer-35-hours') {
    res.redirect('/check-answers')
  } else {
    res.redirect('/disability')
  }
})

// -----------------------------------------------
// DISABILITY
// -----------------------------------------------
router.post('/disability-answer', function (req, res) {
  var disability = req.session.data['disability']
  if (!disability) {
    req.session.data['errors'] = { 'disability': 'Select yes if you have a disability or health condition that affects your ability to work' }
    return res.redirect('/disability')
  }
  req.session.data['errors'] = {}
  if (disability === 'yes') {
    res.redirect('/check-answers')
  } else {
    res.redirect('/hours')
  }
})

// -----------------------------------------------
// HOURS
// -----------------------------------------------
router.post('/hours-answer', function (req, res) {
  var hours = req.session.data['hours']
  var errors = {}
  var hoursInt = parseInt(hours)

  if (!hours || hours.trim() === '') {
    errors['hours'] = 'Enter how many hours per week you plan to work'
  } else if (isNaN(hoursInt) || hoursInt < 1) {
    errors['hours'] = 'Enter a number of hours greater than 0'
  } else if (hoursInt > 168) {
    errors['hours'] = 'Enter a realistic number of hours - there are 168 hours in a week'
  }

  if (Object.keys(errors).length > 0) {
    req.session.data['errors'] = errors
    return res.redirect('/hours')
  }
  req.session.data['errors'] = {}
  res.redirect('/earnings')
})

// -----------------------------------------------
// EARNINGS
// -----------------------------------------------
router.post('/earnings-answer', function (req, res) {
  var earnings = req.session.data['earnings']
  var errors = {}
  var earningsNum = parseFloat(earnings)

  if (!earnings || earnings.trim() === '') {
    errors['earnings'] = 'Enter how much you expect to earn each month'
  } else if (isNaN(earningsNum) || earningsNum < 0) {
    errors['earnings'] = 'Enter a valid amount in pounds, for example 800'
  } else if (earningsNum > 99999) {
    errors['earnings'] = 'Enter a realistic monthly earnings amount'
  }

  if (Object.keys(errors).length > 0) {
    req.session.data['errors'] = errors
    return res.redirect('/earnings')
  }
  req.session.data['errors'] = {}
  res.redirect('/check-answers')
})

// -----------------------------------------------
// RESULTS - POST from check-answers
// -----------------------------------------------
router.post('/results', function (req, res) {
  res.redirect('/results')
})

module.exports = router
