/**
 * Creates the client review form for samcode.in, plus the Google Sheet its
 * answers land in, in your own Google Drive.
 *
 * Run it once:
 *   1. Open https://script.google.com and click "New project".
 *   2. Replace everything in Code.gs with this file and save.
 *   3. Choose createReviewForm in the toolbar and click Run. Allow access
 *      when Google asks (it needs to create a form and a sheet for you).
 *   4. Open View > Logs (or the Execution log): it prints the form's share
 *      link, its edit link and the sheet's id. Next steps:
 *      docs/google-form/README.md.
 *
 * Running it again makes a second, separate form; it never edits the first.
 */
function createReviewForm() {
  var form = FormApp.create('Review your project with Sam')
    .setDescription(
      'Thanks for building with me. Seven short questions, about two minutes. ' +
        'I only publish your review on samcode.in if you say yes at the end, ' +
        'and only with the name you choose.'
    )
    .setConfirmationMessage('Thank you. Your review is in, and I read every one.')
    .setCollectEmail(false)
    .setLimitOneResponsePerUser(false)
    .setAllowResponseEdits(true)
    .setProgressBar(false)
    .setShowLinkToRespondAgain(false);

  // The site reads the answers by these titles. If you rename a question,
  // keep its key word: "name", "role", "project", "review", "publish".
  form.addTextItem().setTitle('Your name').setRequired(true);

  form
    .addTextItem()
    .setTitle('Your role and company')
    .setHelpText('As you want it shown, for example "Founder, Lade Digital".')
    .setRequired(false);

  // A dropdown of the projects on samcode.in. Add new ones here (or in the
  // form editor) as they ship. Dropdowns can't take a typed-in answer, so
  // "Something else" covers anything not listed.
  var project = form.addListItem().setTitle('Which project did we work on?');
  project
    .setChoiceValues([
      '36X',
      'GarageFlow',
      'CK Darji',
      'FirstMerge',
      'Lade Digital',
      'CourtPilot',
      'prmpt',
      'Divide by Zero',
      'Only Education',
      'Something else',
    ])
    .setRequired(true);

  form
    .addParagraphTextItem()
    .setTitle('Your review')
    .setHelpText(
      'What did you need, and what changed once it shipped? Your own words are ' +
        'best; I publish them as you write them.'
    )
    .setValidation(
      FormApp.createParagraphTextValidation()
        .requireTextLengthGreaterThanOrEqualTo(20)
        .setHelpText('A sentence or two, please.')
        .build()
    )
    .setRequired(true);

  form
    .addScaleItem()
    .setTitle('How likely are you to hire me again?')
    .setBounds(1, 5)
    .setLabels('Not likely', 'Already planning it')
    .setRequired(true);

  form
    .addTextItem()
    .setTitle('Email (optional)')
    .setHelpText('Only if you are happy for me to reply. Never published.')
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build())
    .setRequired(false);

  var publish = form.addMultipleChoiceItem().setTitle('Can I publish this review on samcode.in?');
  publish
    .setChoices([
      publish.createChoice('Yes, with my name and role'),
      publish.createChoice('Yes, with my first name only'),
      publish.createChoice('No, keep it private'),
    ])
    .setRequired(true);

  // The response sheet, with the "Approved" column the site checks. Only
  // rows you mark "yes" there (and the client agreed to) are shown.
  var sheet = SpreadsheetApp.create('Review your project with Sam (responses)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());
  SpreadsheetApp.flush();

  var tab = sheet.getSheets().filter(function (s) {
    return s.getFormUrl();
  })[0];
  if (tab) {
    tab.setName('Form responses 1');
    var col = tab.getLastColumn() + 1;
    tab.getRange(1, col).setValue('Approved').setFontWeight('bold');
    tab
      .getRange(2, col, tab.getMaxRows() - 1, 1)
      .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['yes', 'no'], true).build());
    tab.setFrozenRows(1);
  }
  // Drop the empty first tab Sheets makes by default.
  sheet.getSheets().forEach(function (s) {
    if (s !== tab && sheet.getSheets().length > 1 && s.getLastRow() === 0) sheet.deleteSheet(s);
  });

  Logger.log('Share this link with clients:  ' + form.getPublishedUrl());
  Logger.log('Edit the form:                 ' + form.getEditUrl());
  Logger.log('Response sheet:                ' + sheet.getUrl());
  Logger.log('TESTIMONIALS_SHEET_ID=' + sheet.getId());
  Logger.log('NEXT_PUBLIC_REVIEW_FORM_URL=' + form.shortenFormUrl(form.getPublishedUrl()));
}
