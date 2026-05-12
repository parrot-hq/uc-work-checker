//
// routes.js — UC Work Checker prototype
// "Will working affect my Universal Credit?"
//

const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()


// -------------------------------------------------------
// ROUTE 1 — Are you currently claiming UC?
// Yes → work-type | No → not-on-uc
// -------------------------------------------------------
router.post('/claiming-uc-answer', function (req, res) {
  var claiming = req.session.data['claiming-uc']
  if (claiming === 'yes') {
    res.redirect('/work-type')
  } else {
    res.redirect('/not-on-uc')
  }
})


// -------------------------------------------------------
// ROUTE 2 — What kind of work are you considering?
// Always goes to /caring
// -------------------------------------------------------
router.post('/work-type-answer', function (req, res) {
  res.redirect('/caring')
})


// -------------------------------------------------------
// ROUTE 3 — Do you have caring responsibilities?
// child-under-3 or carer-35-hours → check-answers (exempt, skip disability/hours/earnings)
// no → disability
// -------------------------------------------------------
router.post('/caring-answer', function (req, res) {
  var caring = req.session.data['caring']
  if (caring === 'child-under-3' || caring === 'carer-35-hours') {
    res.redirect('/check-answers')
  } else {
    res.redirect('/disability')
  }
})


// -------------------------------------------------------
// ROUTE 4 — Do you have a disability?
// yes → check-answers (may be exempt, skip hours/earnings)
// no → hours
// -------------------------------------------------------
router.post('/disability-answer', function (req, res) {
  var disability = req.session.data['disability']
  if (disability === 'yes') {
    res.redirect('/check-answers')
  } else {
    res.redirect('/hours')
  }
})


// -------------------------------------------------------
// ROUTE 5 — How many hours per week?
// Always goes to /earnings
// -------------------------------------------------------
router.post('/hours-answer', function (req, res) {
  res.redirect('/earnings')
})


// -------------------------------------------------------
// ROUTE 6 — Earnings page posts directly to /check-answers
// (form action in earnings.html handles this as a GET)


// -------------------------------------------------------
// ROUTE 7 — Check answers submit → results
// -------------------------------------------------------
router.post('/check-answers-submit', function (req, res) {
  res.redirect('/results')
})


module.exports = router