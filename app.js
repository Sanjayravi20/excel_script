function doPost(e) {

var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

var data = JSON.parse(e.postData.contents);

sheet.appendRow([
data.name,
data.email,
data.phone,
data.service,
data.date,
data.message
]);

return ContentService.createTextOutput("Success");

}